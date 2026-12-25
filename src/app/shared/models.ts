export interface EventLocation {
  id: number;
  name: string;
  address: string;
  venueByPublicTansport: boolean;
}

export interface CourseDate {
  begin: string;
  end: string;
}

export interface Course {
  id: string;
  name: string;
  instructor: string;
  eventLocationId: number;
  eventLocation: EventLocation;
  dates: CourseDate[];
}

export interface RegistrationInput {
  name: string;
  birthdate: string;
  email: string;
  newsletter: boolean;
  courseId: string;
}

export interface Registration {
  id: number;
  name: string;
  birthdate: string;
  email?: string;
  newsletter?: boolean;
  courseId: string;
  course?: Course;
}
