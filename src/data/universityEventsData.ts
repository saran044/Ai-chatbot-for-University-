import { UniversityEvent } from '../types';
import { generateRollingEvents } from '../services/eventLifecycleService';

export const UNIVERSITY_EVENTS_DATA: UniversityEvent[] = generateRollingEvents(new Date());

