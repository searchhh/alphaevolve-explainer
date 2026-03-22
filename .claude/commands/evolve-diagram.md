# AlphaEvolve Flow Diagram

Create a pixel-art animated diagram showing an AlphaEvolve concept.

## Domain Reference
The AlphaEvolve pipeline:
1. Program Database (population of controllers)
2. LLM Mutation (Gemini/Claude proposes code changes via SEARCH/REPLACE)
3. Evaluation (Python averaged model scores: settling time, overshoot, SSE)
4. Selection (island model, top programs survive)
5. Repeat for thousands of iterations

For Buck-Boost specific:
- Controller outputs duty cycle d ∈ [0, 0.95]
- Plant: di_L/dt = (V_in - (1-d)*v_out) / L
- Fitness = weighted score across startup, load step, input sag, combined

## Concept to diagram: $ARGUMENTS
