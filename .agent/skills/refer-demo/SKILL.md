---
name: refer-demo
description: Serves as a foundational reference mechanism that establishes the /Demo folder as the definitive representation of the intended final product.
---

# Refer Demo Skill

## Description

The referDemo skill serves as a foundational reference mechanism that establishes the `/Demo` folder at the root of a project as the definitive representation of the intended final product, output, and system behavior. Its primary role is to provide contextual grounding by ensuring that all interpretations, planning decisions, and implementation directions remain aligned with the demonstrated end state of the system.

## Usage

The Demo folder contains concrete artifacts such as images, PDFs, markdown documentation, URLs, structured files, or any other informative material that visually, structurally, or functionally expresses the expected outcome. These artifacts collectively communicate the product vision, user interface structure, functional workflows, output formats, and overall system intent in a tangible form, eliminating ambiguity that may arise from purely textual instructions.

## Responsibility

The responsibility of the referDemo skill is to maintain continuous alignment between the evolving system and the reference state defined within the Demo folder, ensuring that the system’s architecture, features, and behavior reflect the demonstrated design and expectations. It acts as a persistent contextual anchor throughout the project lifecycle, supporting accurate interpretation of requirements, preserving consistency in implementation, and preventing divergence from the intended result.

## Goal

By serving as a stable reference baseline, the skill enables informed decision-making, improves implementation accuracy, and ensures that all components of the system contribute toward achieving the demonstrated final product, making the Demo folder the closest representation of the system’s ultimate state and intended operational form.

## Integration

This skill is part of the **Initialization Chain**. It is typically invoked by the `project-initializer` skill at the start of a project to establish the ground truth before any other analysis occurs.
