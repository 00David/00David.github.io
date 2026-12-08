---
title: Personalized PageRank and local communities
summary: Studying communities in a large co-authorship graph with PageRank and Personalized PageRank
code: M2
period: Second master year · 2026–2027
tags: [Python, NumPy, SciPy, NetworkX, Matplotlib, pytest]
homeTags: [Python, NumPy, SciPy]
repo: https://github.com/00David/PersonalizedPageRank
draft: false
---

Graph algorithms project using PageRank and Personalized PageRank (PPR) to find local communities around a chosen vertex.

The project mainly follows two papers: Andersen, Chung and Lang (_Local Graph Partitioning using PageRank Vectors_) and Gleich and Seshadhri (_Vertex Neighborhoods, Low Conductance Cuts, and Good Seeds for Local Community Methods_).

Experiments run on the [DBLP co-authorship graph](https://snap.stanford.edu/data/com-DBLP.html) from SNAP (317,080 vertices, about 1 million edges), stored in CSR format.

Work done:

- PageRank and PPR by power iteration: convergence study (time, iterations).
- PPR by push (Andersen–Chung–Lang): convergence study (time, number of pushes, support size).
- Sweepcut: from the PPR scores, extraction of the group of vertices around the source that is best separated from the rest of the graph, its local community.
- Analysis of the communities found: size, conductance, and how the PPR mass spreads with distance from the source.
- Reproducible pipeline: one command runs every study and writes the CSV results and figures.

The community found around the median-degree source: 73 vertices, conductance 0.33.

<img src="/assets/m2/local-community-ppr.png" alt="Local community of the median-degree vertex in the DBLP graph: 73 vertices numbered by decreasing PPR rank, with their neighbors in the PPR support" loading="lazy" />

Why push was kept: the power iteration support covers almost the whole graph at every precision, while the push support stays local and grows with the precision.

<img src="/assets/m2/support-sizes-ppr.png" alt="Log-scale plot of the PPR support size versus precision: power iteration support stays near 300,000 vertices, push support grows from 1 to about 10,000 vertices" loading="lazy" />

Sweepcut conductance profiles from four sources: each marked point is the minimum that defines the community.

<img src="/assets/m2/conductance-profiles-ppr.png" alt="Conductance of the sweep sets versus their size from four sources, comparing PPR by push and by power iteration" loading="lazy" />
