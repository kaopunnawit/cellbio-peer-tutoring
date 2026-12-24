/* Section P: Protein Sorting, Membrane Trafficking & Intracellular Accumulation (sort 50 pp.) */
CVS.add({
  id: "P",
  short: "Protein Sorting",
  title: "Protein Sorting & Membrane Trafficking",
  kind: "Lecture",
  blurb: "Endosymbiosis (apicoplast), gated transport (nucleus & peroxisome/PEX), transmembrane transport (mitochondria TOM/TIM & ER SRP), vesicular coats (COPII/COPI/clathrin), endocytosis (CME/PCSK9), retrograde pathway, SNAREs, and α1-ATD.",
  items: [
    { t: "c", id: "P-C1", title: "Sorting Pathways, Apicoplast & Gated Transport (Nucleus & Peroxisome)", src: "Protein Sorting slides p.1–22, 29",
      html: CVS.fig("p-overview", "Three major intracellular trafficking routes: gated, transmembrane, and vesicular", "sort", 9) +
            CVS.fig("p-nls", "Importin-mediated cargo passage through the nuclear pore complex driven by Ran-GTP", "sort", 15) },
    { t: "q", id: "P1", src: "AC78 · AC82", core: true, keep: true,
      q: "A PEX abnormality causes accumulation of VLCFA. What type of transport is affected?",
      o: [
        "Gated transport",
        "Transmembrane transport",
        "Anterograde transport",
        "Retrograde transport",
        "Vesicular transport"
      ],
      a: 0,
      ex: "This course's Protein Sorting slides (p.12, 21–22, 29) explicitly classify BOTH nuclear AND peroxisomal import under Gated transport, because peroxisomal PEX13 forms a nuclear-pore-like YG-repeat phase that imports folded cargo proteins. AC78 gave a similar case (very high VLCFA, low plasmalogens, white-matter changes) and asked for the defect: mutation of Pex-encoding genes (Protein Sorting slide p.22)." },
    { t: "q", id: "P2", src: "AC82", core: true, keep: true,
      q: "Fosmidomycin is a malaria medication that targets <i>Plasmodium falciparum</i> but does not harm RBCs and hepatocytes. What organelle is targeted by this drug?",
      o: [
        "Lysosome",
        "Peroxisome",
        "Mitochondria",
        "Apicoplast",
        "Endoplasmic reticulum"
      ],
      a: 3,
      ex: "Plasmodium falciparum possesses an apicoplast (a plastid-derived organelle acquired by secondary endosymbiosis that is absent in humans), making its isoprenoid pathway a selective target for fosmidomycin (Protein Sorting slide p.8)." },

    { t: "c", id: "P-C2", title: "Transmembrane Transport: Mitochondria (TOM/TIM) & ER (SRP)", src: "Protein Sorting slides p.23–30",
      html: CVS.fig("p-mito", "Post-translational import of unfolded precursor proteins across double mitochondrial membranes", "sort", 25) +
            CVS.fig("p-srp", "Co-translational docking of ribosome-nascent chain complex onto the Sec61 translocon", "sort", 26) },
    { t: "q", id: "P3", src: "AC82", core: true, keep: true,
      q: "A protein complex located in the outer mitochondrial membrane carries out translocation of polypeptides with multiple Arg and Lys residues near its N-terminus. What is the name of this complex?",
      o: [
        "SRP",
        "TIM23",
        "TOM",
        "PEX",
        "Translocon"
      ],
      a: 2,
      ex: "The TOM (Translocase of the Outer Membrane) complex recognizes the N-terminal amphipathic α-helix enriched in positively charged Arg and Lys residues on mitochondrial precursor proteins, before handing them to TIM23/TIM22 at the inner membrane (Protein Sorting slides p.25, 29)." },

    { t: "c", id: "P-C3", title: "Vesicular Transport: COPII, COPI, Clathrin & I-Cell Disease", src: "Protein Sorting slides p.31–39",
      html: CVS.fig("p-coats", "Coated-vesicle routes connecting ER, Golgi stacks, trans-Golgi network, and plasma membrane", "sort", 38) },
    { t: "q", id: "P4", src: "AC81", core: true, keep: true,
      q: "A researcher studies a rare genetic disorder where procollagen cannot leave the ER and accumulates inside it. Which vesicle coat protein is most likely defective?",
      o: ["COPI", "COPII", "Clathrin", "Caveolin", "Dynamin"],
      a: 1,
      ex: "COPII-coated vesicles mediate anterograde transport from the ER to the cis-Golgi. A COPII defect traps secretory cargo like procollagen inside the ER (e.g., Cranio-lenticulo-sutural dysplasia; Protein Sorting slides p.37–39). COPI runs retrograde Golgi→ER." },

    { t: "c", id: "P-C4", title: "Endocytosis (CME, FEME, CLIC/GEEC), PCSK9 & Retrograde Pathway", src: "Protein Sorting slides p.40–46",
      html: CVS.fig("p-retro", "Inward trafficking routes carrying plasma-membrane cargo back to Golgi and ER", "sort", 42) },
    { t: "q", id: "P5", src: "AC81", core: true, keep: true,
      q: "A drug inhibits PCSK9, preventing LDL receptor degradation so more LDL binds LDLR at the plasma membrane. Which intracellular transport pathway is primarily increased/affected?",
      o: [
        "Clathrin-mediated endocytosis",
        "COPII-mediated exocytosis",
        "Gated nuclear import",
        "Transmembrane mitochondrial import",
        "Macropinocytosis"
      ],
      a: 0,
      ex: "LDL bound to LDL receptors is internalized via Clathrin-mediated endocytosis (CME). Normally PCSK9 redirects LDLR to lysosomes for degradation; inhibiting PCSK9 keeps LDLR recycling to the plasma membrane, accelerating CME of LDL (Protein Sorting slides p.40–41)." },
    { t: "q", id: "P6", src: "AC81", core: true, keep: true,
      q: "Cells in an experiment cannot transport a substance from the cell membrane to the Golgi apparatus. Which pathway is defective?",
      o: [
        "Retrograde transport",
        "Anterograde transport",
        "Constitutive secretion",
        "Regulated exocytosis",
        "Co-translational ER translocation"
      ],
      a: 0,
      ex: "Movement from the plasma membrane back through endosomes to the Golgi (and onward via COPI to the ER) is retrograde transport (Protein Sorting slide p.42). Bacterial toxins such as Shiga and cholera toxin hijack this route." },

    { t: "c", id: "P-C5", title: "Vesicle Fusion (SNAREs) & Intracellular Accumulation Diseases", src: "Protein Sorting slides p.43–50",
      html: "" },
    { t: "tf", id: "P7", src: "Protein Sorting slides p.43–49", core: false,
      q: "Botulinum toxin cleaves SNARE proteins to block synaptic vesicle fusion, while in α1-antitrypsin deficiency (Z variant) misfolded protein aggregates in hepatocyte ER causing liver cirrhosis and leaves lungs unprotected against neutrophil elastase.",
      a: true,
      ex: "True. v-SNARE and t-SNARE zippering drives vesicle–target fusion (blocked by botulinum/tetanus neurotoxins). Mutant α1-AT Z polymerizes in the ER (gain-of-toxic-function liver injury + loss-of-function emphysema; Protein Sorting slides p.44–49)." }
  ]
});
