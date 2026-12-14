import { pgTable, serial, text, integer, primaryKey } from 'drizzle-orm/pg-core';

  export const employees = pgTable('employees', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    roleId: integer('role_id').notNull().references(() => roles.id),
    email: text('email').unique(),
  });

export const teams = pgTable('teams', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
});

export const teamMembers = pgTable('team_members', {
  employeeId: integer('employee_id').notNull().references(() => employees.id),
  teamId: integer('team_id').notNull().references(() => teams.id),
}, (t) => [primaryKey({ columns: [t.employeeId, t.teamId] })]);

export const roles = pgTable('roles', {
  id: serial('id').primaryKey(),
  name: text('name').notNull().unique(),
});

export const projects = pgTable('projects', {
  id: serial('id').primaryKey(),
  name: text('name').notNull().unique(),
  teamId: integer('team_id').notNull().references(() => teams.id),
});

