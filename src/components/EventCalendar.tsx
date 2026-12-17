import React, { useState, useEffect, useMemo } from 'react';
import { UniversityEvent, EventCategory } from '../types';
import { 
  refreshEventsLifecycle, 
  subscribeToEvents, 
  getStoredActiveEvents,
  getStoredArchivedEvents,
  getActiveDate, 
  getSimulatedDayOffset, 
  setSimulatedDayOffset, 
  isAutoDeleteCompletedEnabled, 
  setAutoDeleteCompletedEnabled, 
  addCustomCollegeEvent, 
  deleteCollegeEvent, 
  resetUniversityEventsToDefaults, 
  purgeCompletedEventsArchive,
  computeEventStatusAndUrgency,
  formatDateISO
} from '../services/eventLifecycleService';
import { useToast } from '../context/ToastContext';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  Video, 
  Users, 
  Sparkles, 
  ExternalLink, 
  Filter, 
  CalendarCheck, 
  Search, 
  CheckCircle2, 
  Bookmark, 
  Download, 
  Plus, 
  Trash2, 
  RotateCcw, 
  FastForward, 
  Archive, 
  Radio, 
  Flame, 
  ShieldCheck,
  X,
  CalendarDays,
  Info
} from 'lucide-react';

interface EventCalendarProps {
  onAskAI?: (prompt: string) => void;
  onOpenInquiry?: () => void;
}

export const EventCalendar: React.FC<EventCalendarProps> = ({
  onAskAI,
  onOpenInquiry
}) => {
  const { toast } = useToast();

  // State synchronized with eventLifecycleService
  const [events, setEvents] = useState<UniversityEvent[]>(() => getStoredActiveEvents());
  const [archivedEvents, setArchivedEvents] = useState<UniversityEvent[]>(() => getStoredArchivedEvents());
  const [activeDate, setActiveDate] = useState<Date>(getActiveDate());
  const [simulatedOffset, setSimulatedOffset] = useState<number>(getSimulatedDayOffset());
  const [autoDelete, setAutoDelete] = useState<boolean>(isAutoDeleteCompletedEnabled());

  // Filter & UI states
  const [selectedTab, setSelectedTab] = useState<'active' | 'today' | 'archived'>('active');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'timeline'>('grid');
  const [savedEventIds, setSavedEventIds] = useState<string[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showSimControls, setShowSimControls] = useState(false);

  // New Event Form State
  const [newEventForm, setNewEventForm] = useState({
    title: '',
    category: 'Admission Key Date' as EventCategory,
    date: formatDateISO(new Date(Date.now() + 86400000 * 2)), // 2 days in future
    time: '10:00 AM - 1:00 PM IST',
    location: 'Main University Auditorium & Online Stream',
    speakerOrHost: 'Department Head & Admissions Dean',
    targetAudience: 'Prospective Students & Enrolled Scholars',
    description: '',
    agenda: 'Registration & Welcome Address\nKeynote & Academic Curriculum Review\nInteractive Q&A Session',
    registrationUrl: 'https://hindustanuniv.ac.in/events',
    meetingLink: '',
    isFeatured: true
  });

  // Subscribe to real-time event updates & daily lifecycle updates
  useEffect(() => {
    // Initial load & prune
    const init = refreshEventsLifecycle();
    setEvents(init.activeEvents);
    setArchivedEvents(init.archivedEvents);
    setActiveDate(getActiveDate());
    setSimulatedOffset(getSimulatedDayOffset());

    const unsubscribe = subscribeToEvents((newActive, newArchived) => {
      setEvents(newActive);
      setArchivedEvents(newArchived);
      setActiveDate(getActiveDate());
      setSimulatedOffset(getSimulatedDayOffset());
    });

    // Check periodically for day rollover
    const timer = setInterval(() => {
      refreshEventsLifecycle();
      setActiveDate(getActiveDate());
    }, 60000);

    return () => {
      unsubscribe();
      clearInterval(timer);
    };
  }, []);

  const categories: (EventCategory | 'All')[] = [
    'All',
    'Admission Key Date',
    'Orientation Schedule',
    'Webinar / Info Session',
    'Scholarship & Exam',
    'Campus Event'
  ];

  const categoryBadgeStyles: Record<string, string> = {
    'Admission Key Date': 'bg-rose-50 text-rose-700 border-rose-200',
    'Orientation Schedule': 'bg-blue-50 text-blue-700 border-blue-200',
    'Webinar / Info Session': 'bg-purple-50 text-purple-700 border-purple-200',
    'Scholarship & Exam': 'bg-amber-50 text-amber-800 border-amber-200',
    'Campus Event': 'bg-emerald-50 text-emerald-800 border-emerald-200'
  };

  // Filtered Events based on active tab, search, category
  const filteredEvents = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const sourceList = selectedTab === 'archived' ? archivedEvents : events;

    return sourceList.filter((item) => {
      // Tab filter
      if (selectedTab === 'today') {
        const { isToday } = computeEventStatusAndUrgency(item.date, activeDate, item.durationDays || 1);
        if (!isToday) return false;
      }

      // Category filter
      const matchCat = selectedCategory === 'All' || item.category === selectedCategory;

      // Search filter
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.targetAudience.toLowerCase().includes(q) ||
        (item.speakerOrHost && item.speakerOrHost.toLowerCase().includes(q));

      return matchCat && matchSearch;
    });
  }, [events, archivedEvents, selectedTab, selectedCategory, searchQuery, activeDate]);

  // Today count
  const todayEventsCount = useMemo(() => {
    return events.filter(e => computeEventStatusAndUrgency(e.date, activeDate, e.durationDays || 1).isToday).length;
  }, [events, activeDate]);

  // Advance simulated day by N days
  const handleAdvanceDay = (daysToAdd: number) => {
    const newOffset = simulatedOffset + daysToAdd;
    setSimulatedDayOffset(newOffset);
    const res = refreshEventsLifecycle();
    
    if (res.deletedCount > 0) {
      toast.info(
        `Daily Flow Updated (+${daysToAdd} day${daysToAdd > 1 ? 's' : ''})`, 
        `${res.deletedCount} completed event(s) auto-deleted & next upcoming events rolled in!`
      );
    } else {
      toast.success(
        `Advanced Date by +${daysToAdd} Day${daysToAdd > 1 ? 's' : ''}`, 
        `Active calendar shifted forward to reflect real-time daily university events.`
      );
    }
  };

  // Reset clock
  const handleResetClock = () => {
    setSimulatedDayOffset(0);
    resetUniversityEventsToDefaults();
    toast.success('Calendar Reset', 'Re-synchronized to real-time today schedule with upcoming rolling events.');
  };

  // Toggle Auto-delete
  const handleToggleAutoDelete = () => {
    const nextVal = !autoDelete;
    setAutoDelete(nextVal);
    setAutoDeleteCompletedEnabled(nextVal);
    toast.info(
      nextVal ? 'Auto-Cleanup Enabled' : 'Auto-Cleanup Disabled',
      nextVal 
        ? 'Completed past events will be automatically pruned from the active feed.' 
        : 'Past events will remain visible in the active feed until manually cleared.'
    );
  };

  // Bookmark toggle
  const toggleSaveEvent = (eventId: string, title: string) => {
    if (savedEventIds.includes(eventId)) {
      setSavedEventIds(savedEventIds.filter(id => id !== eventId));
      toast.info('Reminder Removed', `Removed ${title} from saved reminders.`);
    } else {
      setSavedEventIds([...savedEventIds, eventId]);
      toast.success('Reminder Set!', `Added ${title} to your admission calendar bookmarks.`);
    }
  };

  // Register click
  const handleRegister = (event: UniversityEvent) => {
    if (event.registrationUrl) {
      toast.info('Opening Registration Portal', `Redirecting to ${event.title} portal...`);
      window.open(event.registrationUrl, '_blank', 'noopener,noreferrer');
    } else if (onOpenInquiry) {
      onOpenInquiry();
    } else {
      toast.info('Admissions Office Registered', 'Your interest has been noted. Verification officers will contact you.');
    }
  };

  // Delete event
  const handleDeleteEvent = (eventId: string, title: string) => {
    deleteCollegeEvent(eventId);
    toast.success('Event Removed', `Deleted "${title}" from the university schedule.`);
  };

  // Export iCalendar
  const exportToICalendar = (event: UniversityEvent) => {
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//HITS Chennai//Admissions Events//EN
BEGIN:VEVENT
SUMMARY:${event.title}
DESCRIPTION:${event.description} - Host: ${event.speakerOrHost || 'HITS Admissions'}
LOCATION:${event.location}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${event.id}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Calendar Invite Downloaded', 'Added event to your calendar app (.ics file).');
  };

  // Handle Add Event Submit
  const handleAddEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventForm.title.trim()) {
      toast.error('Missing Title', 'Please enter a title for the college event.');
      return;
    }

    const agendaArray = newEventForm.agenda
      .split('\n')
      .map(item => item.trim())
      .filter(item => item.length > 0);

    addCustomCollegeEvent({
      title: newEventForm.title.trim(),
      category: newEventForm.category,
      date: newEventForm.date,
      time: newEventForm.time.trim(),
      location: newEventForm.location.trim(),
      speakerOrHost: newEventForm.speakerOrHost.trim(),
      targetAudience: newEventForm.targetAudience.trim(),
      description: newEventForm.description.trim() || 'Official college event conducted by Hindustan Institute of Technology and Science.',
      agendaItems: agendaArray.length > 0 ? agendaArray : ['Event Inauguration', 'Session Delivery', 'Open Discussion'],
      registrationUrl: newEventForm.registrationUrl.trim(),
      meetingLink: newEventForm.meetingLink.trim(),
      isFeatured: newEventForm.isFeatured
    });

    toast.success('Event Scheduled', `"${newEventForm.title}" added to the university active events!`);
    setShowAddModal(false);
    setNewEventForm({
      title: '',
      category: 'Admission Key Date',
      date: formatDateISO(new Date(Date.now() + 86400000 * 2)),
      time: '10:00 AM - 1:00 PM IST',
      location: 'Main University Auditorium & Online Stream',
      speakerOrHost: 'Department Head & Admissions Dean',
      targetAudience: 'Prospective Students & Enrolled Scholars',
      description: '',
      agenda: 'Registration & Welcome Address\nKeynote & Academic Curriculum Review\nInteractive Q&A Session',
      registrationUrl: 'https://hindustanuniv.ac.in/events',
      meetingLink: '',
      isFeatured: true
    });
  };

  const formattedActiveDateStr = useMemo(() => {
    return activeDate.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }, [activeDate]);

  return (
    <section id="admissions-event-calendar" className="space-y-6">
      {/* CALENDAR HEADER & DAILY LIFECYCLE CONTROLS */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-50 text-blue-800 text-xs font-bold border border-blue-100">
                <CalendarIcon className="w-3.5 h-3.5 text-blue-600" />
                <span>Live Daily University Academic & Admission Calendar</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200">
                <Radio className="w-3 h-3 text-emerald-600 animate-pulse" />
                <span>Auto-Updating Daily Events</span>
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              Main Campus Events, Key Dates & Webinars
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Completed college events are automatically retired from the active roster while incoming upcoming dates, entrance exams, technical hackathons, and webinars are dynamically rolled forward daily.
            </p>
          </div>

          {/* Top Actions */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowSimControls(!showSimControls)}
              className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                showSimControls 
                  ? 'bg-amber-50 text-amber-900 border-amber-300' 
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
              title="Test daily date flow and automatic deletion of completed events"
            >
              <Flame className="w-3.5 h-3.5 text-amber-600" />
              <span>Daily Flow Simulator</span>
            </button>

            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add College Event</span>
            </button>
          </div>
        </div>

        {/* DAILY FLOW SIMULATION DRAWER (Interactive Proof of Auto-Deletion & Daily Updates) */}
        {showSimControls && (
          <div className="my-5 p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-950 space-y-3 animate-in fade-in slide-in-from-top-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-amber-200/60">
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-700 shrink-0" />
                <span className="font-bold">Daily Time-Progression Simulator:</span>
                <span className="bg-amber-200/80 text-amber-900 px-2 py-0.5 rounded font-mono font-bold">
                  Active Reference: {formattedActiveDateStr}
                  {simulatedOffset !== 0 && ` (+${simulatedOffset}d simulated)`}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleAutoDelete}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold border transition-colors ${
                    autoDelete 
                      ? 'bg-emerald-600 text-white border-emerald-700' 
                      : 'bg-slate-200 text-slate-700 border-slate-300'
                  }`}
                >
                  {autoDelete ? '✓ Auto-Delete Completed: ON' : '✕ Auto-Delete Completed: OFF'}
                </button>
              </div>
            </div>

            <p className="text-[11px] text-amber-900/90 leading-relaxed">
              Advance the calendar by 1 or 3 days to test how past events are <strong>automatically deleted</strong> and <strong>next upcoming events</strong> are dynamically queued and added.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => handleAdvanceDay(1)}
                className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-1 shadow-xs transition-colors"
              >
                <FastForward className="w-3.5 h-3.5" />
                <span>Advance +1 Day (Tomorrow)</span>
              </button>

              <button
                type="button"
                onClick={() => handleAdvanceDay(3)}
                className="px-3 py-1.5 rounded-lg bg-amber-700 hover:bg-amber-800 text-white font-bold text-xs flex items-center gap-1 shadow-xs transition-colors"
              >
                <FastForward className="w-3.5 h-3.5" />
                <span>Advance +3 Days</span>
              </button>

              <button
                type="button"
                onClick={handleResetClock}
                className="px-3 py-1.5 rounded-lg bg-white hover:bg-amber-100 text-amber-900 border border-amber-300 font-bold text-xs flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset to Real-Time Today</span>
              </button>
            </div>
          </div>
        )}

        {/* TABS & SEARCH BAR */}
        <div className="pt-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* View Tabs */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 self-start md:self-auto overflow-x-auto max-w-full">
              <button
                type="button"
                onClick={() => setSelectedTab('active')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  selectedTab === 'active'
                    ? 'bg-white text-blue-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <CalendarCheck className="w-3.5 h-3.5 text-blue-600" />
                <span>Active & Upcoming ({events.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedTab('today')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  selectedTab === 'today'
                    ? 'bg-white text-emerald-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Radio className="w-3.5 h-3.5 text-emerald-600" />
                <span>Today's Daily Events ({todayEventsCount})</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedTab('archived')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  selectedTab === 'archived'
                    ? 'bg-white text-purple-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Archive className="w-3.5 h-3.5 text-purple-600" />
                <span>Auto-Purged Completed ({archivedEvents.length})</span>
              </button>
            </div>

            {/* Layout Mode Toggle */}
            <div className="flex items-center gap-2 self-end md:self-auto">
              <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 border border-slate-200">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    viewMode === 'grid'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Cards
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('timeline')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    viewMode === 'timeline'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Timeline
                </button>
              </div>
            </div>
          </div>

          {/* Search & Category Filter */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="search-calendar-events"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search college events, entrance exams, masterclasses, symposiums..."
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
              />
            </div>

            {selectedTab === 'archived' && archivedEvents.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  purgeCompletedEventsArchive();
                  toast.success('Archive Cleared', 'Permanently removed all archived completed events.');
                }}
                className="px-3.5 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold transition-colors flex items-center gap-1.5 shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear Archive</span>
              </button>
            )}
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1">
              Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN EVENTS DISPLAY */}
      {filteredEvents.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <CalendarIcon className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">
            {selectedTab === 'today'
              ? 'No live events scheduled for today'
              : selectedTab === 'archived'
              ? 'No completed events in archive'
              : 'No matching upcoming events found'}
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            {selectedTab === 'today'
              ? 'Switch to the "Active & Upcoming" tab to see scheduled milestones for the coming days.'
              : 'Try adjusting your search query or reset category filter.'}
          </p>
          <div className="flex items-center justify-center gap-2 pt-2">
            <button
              onClick={() => {
                setSelectedTab('active');
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition-colors"
            >
              Show All Upcoming Events
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-800 font-bold text-xs hover:bg-slate-200 transition-colors"
            >
              Schedule New Event
            </button>
          </div>
        </div>
      ) : viewMode === 'grid' ? (
        /* GRID / CARDS VIEW */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredEvents.map((evt) => {
            const isSaved = savedEventIds.includes(evt.id);
            const badgeClass = categoryBadgeStyles[evt.category] || 'bg-slate-100 text-slate-800 border-slate-200';
            const urgency = computeEventStatusAndUrgency(evt.date, activeDate);

            return (
              <div
                key={evt.id}
                id={`event-card-${evt.id}`}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:border-blue-300 hover:shadow-md transition-all group relative"
              >
                <div className="space-y-3">
                  {/* Category & Dynamic Urgency Badges */}
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badgeClass}`}>
                      {evt.category}
                    </span>

                    {urgency.isToday ? (
                      <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-md border border-emerald-300 flex items-center gap-1 shadow-xs">
                        <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping shrink-0" />
                        <span>Live Today</span>
                      </span>
                    ) : urgency.isPast ? (
                      <span className="text-[11px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                        Completed
                      </span>
                    ) : (
                      <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                        {urgency.urgencyLabel}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">
                    {evt.title}
                  </h3>

                  {/* Date & Time */}
                  <div className="space-y-1.5 text-xs text-slate-600 pt-1">
                    <div className="flex items-center gap-2 font-semibold text-slate-900">
                      <CalendarIcon className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>{evt.displayDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{evt.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      {evt.category.includes('Webinar') ? (
                        <Video className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                      ) : (
                        <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                      )}
                      <span className="truncate">{evt.location}</span>
                    </div>
                  </div>

                  {/* Description Snippet */}
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 pt-1 border-t border-slate-100">
                    {evt.description}
                  </p>

                  {/* Speaker/Host snippet */}
                  {evt.speakerOrHost && (
                    <div className="text-[11px] text-slate-500 bg-slate-50 p-2 rounded-lg border border-slate-100 flex items-start gap-1.5">
                      <Users className="w-3 h-3 text-blue-600 mt-0.5 shrink-0" />
                      <span className="line-clamp-1">{evt.speakerOrHost}</span>
                    </div>
                  )}
                </div>

                {/* Card Actions */}
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleSaveEvent(evt.id, evt.title)}
                      className={`p-2 rounded-lg border transition-colors ${
                        isSaved
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : 'bg-slate-50 text-slate-500 hover:text-slate-800 border-slate-200'
                      }`}
                      title={isSaved ? 'Remove bookmark' : 'Bookmark event'}
                    >
                      <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-amber-500 text-amber-600' : ''}`} />
                    </button>

                    <button
                      type="button"
                      onClick={() => exportToICalendar(evt)}
                      className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 transition-colors"
                      title="Download Calendar (.ics) invite"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteEvent(evt.id, evt.title)}
                      className="p-2 rounded-lg bg-slate-50 hover:bg-red-50 text-slate-400 hover:text-red-600 border border-slate-200 hover:border-red-200 transition-colors"
                      title="Delete this event record"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    {onAskAI && (
                      <button
                        type="button"
                        onClick={() => onAskAI(`What are the key details, schedule, and registration procedure for ${evt.title}?`)}
                        className="p-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 transition-colors text-xs font-semibold flex items-center gap-1"
                        title="Ask AI about this event"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleRegister(evt)}
                      className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1"
                    >
                      <span>{evt.category.includes('Webinar') ? 'Join Webinar' : 'Register'}</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* TIMELINE VIEW */
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
            {filteredEvents.map((evt, idx) => {
              const badgeClass = categoryBadgeStyles[evt.category] || 'bg-slate-100 text-slate-800 border-slate-200';
              const isSaved = savedEventIds.includes(evt.id);
              const urgency = computeEventStatusAndUrgency(evt.date, activeDate);

              return (
                <div key={evt.id} className="relative">
                  {/* Circle Node */}
                  <div className="absolute -left-6 sm:-left-8 top-1.5 w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center ring-4 ring-blue-50 shadow-xs">
                    {idx + 1}
                  </div>

                  {/* Timeline Event Card */}
                  <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-5 sm:p-6 hover:bg-white hover:shadow-md transition-all">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badgeClass}`}>
                            {evt.category}
                          </span>
                          <span className="text-xs font-bold text-blue-700 flex items-center gap-1">
                            <CalendarIcon className="w-3.5 h-3.5" />
                            <span>{evt.displayDate}</span>
                          </span>
                          <span className="text-slate-300">•</span>
                          <span className="text-xs text-slate-600 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{evt.time}</span>
                          </span>
                          <span className="text-slate-300">•</span>
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                            {urgency.urgencyLabel}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-slate-950">
                          {evt.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
                          {evt.description}
                        </p>

                        {/* Agenda highlights */}
                        {evt.agendaItems && evt.agendaItems.length > 0 && (
                          <div className="pt-2">
                            <span className="text-[11px] font-bold text-slate-700 block mb-1">
                              Key Highlights / Agenda:
                            </span>
                            <ul className="space-y-1 text-xs text-slate-600 pl-1">
                              {evt.agendaItems.map((item, i) => (
                                <li key={i} className="flex items-start gap-1.5">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      {/* Side Actions */}
                      <div className="flex lg:flex-col items-center gap-2 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-200">
                        <button
                          type="button"
                          onClick={() => handleRegister(evt)}
                          className="w-full px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-1.5"
                        >
                          <span>{evt.category.includes('Webinar') ? 'Join Live Session' : 'Register Now'}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => exportToICalendar(evt)}
                          className="w-full px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-200 transition-colors flex items-center justify-center gap-1.5"
                        >
                          <Download className="w-3.5 h-3.5 text-slate-500" />
                          <span>Export .ICS</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteEvent(evt.id, evt.title)}
                          className="w-full px-3 py-1.5 rounded-xl bg-white hover:bg-red-50 text-red-700 font-semibold text-xs border border-slate-200 hover:border-red-200 transition-colors flex items-center justify-center gap-1.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SCHEDULE NEW COLLEGE EVENT MODAL */}
      {showAddModal && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setShowAddModal(false)}
        >
          <div 
            className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95 text-slate-900 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-blue-100 text-blue-800">
                  <CalendarDays className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-950">Schedule University Event</h3>
                  <p className="text-xs text-slate-500">Add an academic date, seminar, symposium, or webinar to the daily calendar.</p>
                </div>
              </div>
              <button 
                onClick={() => setShowAddModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddEventSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Event Title *</label>
                <input
                  type="text"
                  required
                  value={newEventForm.title}
                  onChange={(e) => setNewEventForm({ ...newEventForm, title: e.target.value })}
                  placeholder="e.g. HITSEEE Merit Counseling & Seat Allotment Round 2"
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Category</label>
                  <select
                    value={newEventForm.category}
                    onChange={(e) => setNewEventForm({ ...newEventForm, category: e.target.value as EventCategory })}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs bg-white"
                  >
                    {categories.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Event Date (YYYY-MM-DD) *</label>
                  <input
                    type="date"
                    required
                    value={newEventForm.date}
                    onChange={(e) => setNewEventForm({ ...newEventForm, date: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Timing & Slots</label>
                  <input
                    type="text"
                    required
                    value={newEventForm.time}
                    onChange={(e) => setNewEventForm({ ...newEventForm, time: e.target.value })}
                    placeholder="e.g. 10:00 AM - 4:00 PM IST"
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Venue / Location</label>
                  <input
                    type="text"
                    required
                    value={newEventForm.location}
                    onChange={(e) => setNewEventForm({ ...newEventForm, location: e.target.value })}
                    placeholder="e.g. Main Auditorium / Zoom Live"
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Host / Key Speaker</label>
                  <input
                    type="text"
                    value={newEventForm.speakerOrHost}
                    onChange={(e) => setNewEventForm({ ...newEventForm, speakerOrHost: e.target.value })}
                    placeholder="e.g. Dr. S. Rajeswari & Amazon Architects"
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Target Audience</label>
                  <input
                    type="text"
                    value={newEventForm.targetAudience}
                    onChange={(e) => setNewEventForm({ ...newEventForm, targetAudience: e.target.value })}
                    placeholder="e.g. B.Tech & B.Arch Applicants"
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Event Overview & Description</label>
                <textarea
                  rows={2}
                  value={newEventForm.description}
                  onChange={(e) => setNewEventForm({ ...newEventForm, description: e.target.value })}
                  placeholder="Summary of what the event covers, key takeaways, and requirements..."
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Key Agenda Items (One item per line)</label>
                <textarea
                  rows={3}
                  value={newEventForm.agenda}
                  onChange={(e) => setNewEventForm({ ...newEventForm, agenda: e.target.value })}
                  placeholder="Item 1\nItem 2\nItem 3"
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 font-mono"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Registration / Portal URL</label>
                <input
                  type="url"
                  value={newEventForm.registrationUrl}
                  onChange={(e) => setNewEventForm({ ...newEventForm, registrationUrl: e.target.value })}
                  placeholder="https://hindustanuniv.ac.in/register"
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900"
                />
              </div>

              <div className="flex items-center gap-3 pt-3">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-colors"
                >
                  Schedule & Add Event
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
