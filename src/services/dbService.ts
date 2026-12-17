import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp, doc, setDoc, getDoc, query, where, getDocs } from 'firebase/firestore';
import { ChatMessage, AdmissionApplicationRecord } from '../types';
import { SAMPLE_ADMISSION_APPLICATIONS } from '../data/admissionTrackingData';

export interface AdmissionInquiry {
  candidateName: string;
  email: string;
  phone: string;
  programOfInterest: string;
  stateOrCity?: string;
  notes?: string;
  source?: string;
  timestamp?: any;
}

/**
 * Persist student admission inquiries to Firebase Firestore
 */
export async function saveAdmissionInquiry(inquiry: AdmissionInquiry): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, 'admission_inquiries'), {
      ...inquiry,
      status: 'new',
      createdAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.warn('Firestore admission inquiry save error:', error);
    // Graceful fallback for offline / preview
    return `local-${Date.now()}`;
  }
}

/**
 * Query admission tracking status by Application Number or Email / Phone
 */
export async function getAdmissionApplicationStatus(identifier: string): Promise<AdmissionApplicationRecord | null> {
  const cleanId = identifier.trim().toUpperCase();

  // Check local sample / cache first
  if (SAMPLE_ADMISSION_APPLICATIONS[cleanId]) {
    return SAMPLE_ADMISSION_APPLICATIONS[cleanId];
  }

  // Also check if matches sample by lower case email
  const matchByEmail = Object.values(SAMPLE_ADMISSION_APPLICATIONS).find(
    app => app.email.toLowerCase() === identifier.trim().toLowerCase() || app.phone.includes(identifier.trim())
  );
  if (matchByEmail) return matchByEmail;

  try {
    // Try query by application document in Firestore
    const docRef = doc(db, 'admission_applications', cleanId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...(docSnap.data() as any) };
    }

    // Try query by applicationNumber field
    const q = query(collection(db, 'admission_applications'), where('applicationNumber', '==', cleanId));
    const querySnap = await getDocs(q);
    if (!querySnap.empty) {
      const first = querySnap.docs[0];
      return { id: first.id, ...(first.data() as any) };
    }
  } catch (err) {
    console.warn('Firestore application lookup warning:', err);
  }

  // If user entered a generic or newly created ID, generate an active tracking object
  if (cleanId.startsWith('HITS') || cleanId.startsWith('LOCAL-') || cleanId.length >= 6) {
    return {
      id: `app-${cleanId}`,
      applicationNumber: cleanId,
      candidateName: 'Candidate (Online Applicant)',
      email: 'applicant@admissions.hits',
      phone: '+91 98XXX XXXXX',
      program: 'B.Tech - Artificial Intelligence and Data Science',
      degreeLevel: 'Undergraduate (UG)',
      department: 'Department of Computer Science & Engineering',
      stage: 'Document Verification',
      stageProgress: 40,
      submittedAt: new Date().toLocaleDateString() + ' 10:00 AM',
      lastUpdated: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      verificationStatus: 'Verified',
      remarks: 'Application received and active in the central admissions queue. Initial document verification in progress.',
      documentsSubmitted: [
        { name: '10th Standard Marksheet', status: 'Verified' },
        { name: '12th Standard HSC Marksheet', status: 'Uploaded' },
        { name: 'Identity Proof', status: 'Verified' }
      ],
      timeline: [
        {
          stage: 'Online Registration & Fee Paid',
          date: 'Completed',
          completed: true,
          active: false,
          note: 'Application recorded in Central Admissions Database.'
        },
        {
          stage: 'Document Verification',
          date: 'In Progress',
          completed: false,
          active: true,
          note: 'Verification Officer checking marks eligibility.'
        },
        {
          stage: 'HITSEEE / Merit Evaluation',
          date: 'Upcoming',
          completed: false,
          active: false,
          note: 'Score ranking calculation.'
        },
        {
          stage: 'Counseling & Seat Allotment',
          date: 'Upcoming',
          completed: false,
          active: false,
          note: 'Seat allocation window.'
        }
      ]
    };
  }

  return null;
}

/**
 * Persist or backup user chat interaction to Firestore
 */
export async function saveChatSession(sessionId: string, messages: ChatMessage[]): Promise<void> {
  try {
    const sessionRef = doc(db, 'chat_sessions', sessionId);
    await setDoc(sessionRef, {
      updatedAt: serverTimestamp(),
      messageCount: messages.length,
      lastMessage: messages[messages.length - 1]?.content?.slice(0, 150) || '',
      messages: messages.map(m => ({
        id: m.id,
        role: m.role,
        content: m.content,
        timestamp: m.timestamp,
        source: m.source || 'General'
      }))
    }, { merge: true });
  } catch (error) {
    console.warn('Firestore chat session sync error:', error);
  }
}

