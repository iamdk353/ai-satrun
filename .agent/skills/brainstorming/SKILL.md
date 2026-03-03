---
name: brainstorming
description: Exploratory design skill. You MUST use this before any implementation work to validate user intent and agree on a design.
---

# Brainstorming Ideas Into Designs

## When to use this skill

- When the user asks for a new feature but hasn't provided a spec.
- When the user's request is ambiguous or high-risk.
- When the user asks "How should I build X?".
- Before invoking any coding or implementation skills for non-trivial tasks.

## Workflow

[ ] Explore project context (files, docs, recent commits)
[ ] Ask clarifying questions (one at a time)
[ ] Propose 2-3 approaches with trade-offs
[ ] Present design sections and get approval
[ ] Write design doc to `docs/plans/` (Save as `YYYY-MM-DD-<topic>-design.md`)
[ ] Transition to implementation (e.g., creating a plan)

## Instructions

### 1. Explore & Understand

- **Audit**: Check existing files and documentation to understand where the new feature fits.
- **Clarify**: Ask ONE question at a time.
  - Focus on purpose, constraints, and success criteria.
  - Prefer multiple-choice questions for efficiency.

### 2. Propose Approaches

- **Options**: Always offer 2-3 distinct ways to solve the problem.
- **Trade-offs**: Briefly explain pros/cons (e.g., "Option A is faster but less scalable; Option B is robust but complex").
- **Recommendation**: State your preferred approach and why.

### 3. Present & Validate Design

- **Iterative Reveal**: Present the design in chunks (Architecture -> Components -> Data Flow).
- **Check-in**: Ask "Does this look right?" after each section.
- **Hard Gate**: Do NOT proceed to implementation until the user explicitly approves the design.

### 4. Output & Transition

- **Documentation**: Once approved, save the full design to `docs/plans/YYYY-MM-DD-<topic>-design.md`.
- **Next Step**: End the session by asking if the user is ready to move to the planning/implementation phase.

## Resources

- **Design Template**:

  ```markdown
  # [Feature Name] Design

  ## Goal

  [1-sentence description]

  ## Architecture

  [Diagram or description]

  ## Components

  - [Component A]: [Responsibility]

  ## Data Flow

  1. User clicks...
  2. Server receives...
  ```
