'use server';
/**
 * @fileOverview An AI agent for generating an initial academic timetable.
 *
 * - adminGenerateInitialTimetable - A function that handles the timetable generation process.
 * - AdminGenerateInitialTimetableInput - The input type for the adminGenerateInitialTimetable function.
 * - AdminGenerateInitialTimetableOutput - The return type for the adminGenerateInitialTimetable function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FacultySchema = z.object({
  id: z.string().describe('Unique identifier for the faculty member.'),
  name: z.string().describe('Name of the faculty member.'),
  expertise: z.array(z.string()).describe('List of subjects or course IDs the faculty member can teach.'),
  availability: z.array(z.string()).describe('List of time slots when the faculty is available (e.g., "Monday 9:00-10:00").'),
});

const CourseSchema = z.object({
  id: z.string().describe('Unique identifier for the course.'),
  name: z.string().describe('Name of the course.'),
  credits: z.number().int().describe('Number of credits for the course.'),
  requiredHoursPerWeek: z.number().int().describe('Total hours required for the course per week.'),
});

const RoomSchema = z.object({
  id: z.string().describe('Unique identifier for the room.'),
  name: z.string().describe('Name or number of the room.'),
  capacity: z.number().int().describe('Seating capacity of the room.'),
  availableSlots: z.array(z.string()).describe('List of time slots when the room is available (e.g., "Monday 9:00-10:00").'),
});

const TimetableEntrySchema = z.object({
  courseId: z.string().describe('ID of the course scheduled.'),
  facultyId: z.string().describe('ID of the faculty assigned to teach.'),
  roomId: z.string().describe('ID of the room where the class will be held.'),
  day: z.string().describe('Day of the week (e.g., "Monday").'),
  timeSlot: z.string().describe('Time slot for the class (e.g., "9:00-10:00").'),
  durationHours: z.number().int().describe('Duration of the class in hours.'),
});

const AdminGenerateInitialTimetableInputSchema = z.object({
  faculties: z.array(FacultySchema).describe('List of all faculty members with their details.'),
  courses: z.array(CourseSchema).describe('List of all courses with their requirements.'),
  rooms: z.array(RoomSchema).describe('List of all available rooms with their capacities and availability.'),
  currentTimetable: z.array(TimetableEntrySchema).optional().describe('Optional: Existing timetable data if modifications are needed or as a reference.'),
  workloadBalancingPreference: z.string().optional().describe('Optional: A string describing the preference for workload balancing (e.g., "distribute evenly", "prioritize senior faculty", "minimize overtime").'),
  constraints: z.string().optional().describe('Optional: Additional specific constraints or preferences as a free-form string.'),
});
export type AdminGenerateInitialTimetableInput = z.infer<typeof AdminGenerateInitialTimetableInputSchema>;

const AdminGenerateInitialTimetableOutputSchema = z.object({
  timetable: z.array(TimetableEntrySchema).describe('The generated academic timetable.'),
  notes: z.string().optional().describe('Any notes or considerations identified by the AI during generation.'),
  warnings: z.array(z.string()).optional().describe('Any warnings or conflicts that could not be fully resolved.'),
});
export type AdminGenerateInitialTimetableOutput = z.infer<typeof AdminGenerateInitialTimetableOutputSchema>;

export async function adminGenerateInitialTimetable(input: AdminGenerateInitialTimetableInput): Promise<AdminGenerateInitialTimetableOutput> {
  return adminGenerateInitialTimetableFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adminGenerateInitialTimetablePrompt',
  input: { schema: AdminGenerateInitialTimetableInputSchema },
  output: { schema: AdminGenerateInitialTimetableOutputSchema },
  prompt: `You are an expert academic timetable generator. Your task is to create an initial draft of an academic timetable for a college, considering various factors such as faculty availability, expertise, course credit requirements, and workload balancing.

Here is the data:

## Faculties:
{{#each faculties}}
- ID: {{{id}}}, Name: {{{name}}}, Expertise: {{#each expertise}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}, Availability: {{#each availability}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{/each}}

## Courses:
{{#each courses}}
- ID: {{{id}}}, Name: {{{name}}}, Credits: {{{credits}}}, Required Hours Per Week: {{{requiredHoursPerWeek}}}
{{/each}}

## Rooms:
{{#each rooms}}
- ID: {{{id}}}, Name: {{{name}}}, Capacity: {{{capacity}}}, Available Slots: {{#each availableSlots}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{/each}}

{{#if currentTimetable}}
## Existing Timetable (for reference or modification):
{{{JSON.stringify currentTimetable}}}
{{/if}}

{{#if workloadBalancingPreference}}
## Workload Balancing Preference:
{{{workloadBalancingPreference}}}
{{/if}}

{{#if constraints}}
## Additional Constraints:
{{{constraints}}}
{{/if}}

Generate a timetable that assigns courses to faculty, rooms, days, and time slots. Ensure that:
1. Each course's \`requiredHoursPerWeek\` is met.
2. Faculty are assigned courses matching their \`expertise\`.
3. Faculty \`availability\` is respected.
4. Rooms \`availableSlots\` are respected.
5. Avoid conflicts (one faculty, room, or course cannot be in two places at once).
6. Balance workload among faculty as per \`workloadBalancingPreference\`.
7. For each timetable entry, specify the \`durationHours\`.
8. Output only the JSON object, matching the provided output schema. Include any \`notes\` or \`warnings\` if necessary.
`,
});

const adminGenerateInitialTimetableFlow = ai.defineFlow(
  {
    name: 'adminGenerateInitialTimetableFlow',
    inputSchema: AdminGenerateInitialTimetableInputSchema,
    outputSchema: AdminGenerateInitialTimetableOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
