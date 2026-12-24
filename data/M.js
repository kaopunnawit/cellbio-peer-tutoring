/* Section M: Macromolecules of Life (170869 Macromolecules of life lecture-Aug26.pdf, 61 pp.) */
CVS.add({
  id: "M",
  short: "Macromol",
  title: "Macromolecules of Life",
  kind: "Lecture",
  blurb: "Prokaryote vs eukaryote organization, covalent vs non-covalent bonds, protein folding, carbohydrates & glycosidic bonds, nucleic acids, lipids, and supramolecular assembly.",
  items: [
    { t: "c", id: "M-C1", title: "Prokaryotic vs Eukaryotic Cells & Central Dogma", src: "Macro slides p.9–14",
      html: CVS.fig("m-prokeuk", "Genetic information flow in bacteria versus nucleated cells", "macro", 12) },
    { t: "q", id: "M1", src: "AC78 · AC81", core: true, keep: true,
      q: "Which of the following is NOT found in prokaryote?",
      o: [
        "Circular DNA",
        "Polyribosome",
        "Coupling of transcription and translation",
        "Polycistronic mRNA",
        "Histone proteins"
      ],
      a: 4,
      ex: "Prokaryotes have circular naked DNA, polyribosomes, coupled transcription–translation, and polycistronic mRNA, but lack true histone-packaged chromatin and membrane-bound nuclei (Macro slides p.10–14)." },
    { t: "q", id: "M2", src: "AC79", core: true, keep: true,
      q: "Which structure isn’t found in eukaryotic cells?",
      o: [
        "Coupling of transcription and translation",
        "Monocistronic mRNA",
        "Circular DNA",
        "Polysome",
        "70S Ribosome"
      ],
      a: 0,
      ex: "Prokaryotes have no nuclear envelope, so ribosomes start translating an mRNA while RNA polymerase is still making it. Eukaryotes transcribe in the nucleus and translate in the cytosol. Eukaryotic cells do have circular DNA and 70S ribosomes, inside mitochondria." },
    { t: "q", id: "M3", src: "AC76 · AC77 · AC82", core: false, keep: true,
      q: "Which of the following is found in both prokaryotes and eukaryotes?",
      o: [
        "Linear DNA",
        "Polyribosome",
        "Coupling of transcription and translation",
        "5' cap",
        "Histone proteins"
      ],
      a: 1,
      ex: "Polyribosomes (several ribosomes translating one mRNA at the same time) occur in both prokaryotes and eukaryotes (Macro slide p.13). Coupling is prokaryotic; linear chromosomes, the 5' cap and histones are eukaryotic. AC76 and AC77 asked the same with coupling of transcription and translation, 7-methylguanosine capping, RNA maturation and glycosylation as distractors." },

    { t: "c", id: "M-C2", title: "Chemical Bonds & Protein Folding", src: "Macro slides p.25–36",
      html: CVS.fig("m-bonds", "Strong covalent linkages versus weak non-covalent macromolecular interactions", "macro", 26) +
            CVS.fig("m-secstr", "Polypeptide backbone folding motifs stabilized without side chains", "macro", 35) },
    { t: "q", id: "M4", src: "AC81 · AC82", core: true, keep: true,
      q: "Which force is associated with formation of alpha helix and beta pleated motifs?",
      o: [
        "Hydrogen",
        "Disulfide",
        "Ionic",
        "Covalent",
        "Hydrophobic"
      ],
      a: 0,
      ex: "Secondary structures (α-helices and β-pleated sheets) are stabilized by hydrogen bonds between backbone N–H and C=O groups without involving amino acid side chains (Macro slide p.35). AC81 asked what interaction is present in β-pleated sheets, with the same key and dipole-dipole interaction among the distractors." },
    { t: "q", id: "M5", src: "AC82 Part II", core: false, keep: true,
      q: "A mutation occurs in the active site of an enzyme with glutamate being replaced by alanine, causing the enzyme to be unable to bind to its substrate. What type of bonding is most likely affected?",
      o: [
        "Disulfide bond",
        "Ionic bond",
        "Covalent bond",
        "Hydrogen bond",
        "Hydrophobic interactions"
      ],
      a: 1,
      ex: "Glutamate has a negatively charged carboxylate side chain (−COO⁻) that forms ionic bonds with positively charged groups on a substrate. Alanine is nonpolar and uncharged, so the ionic bond is lost." },

    { t: "c", id: "M-C3", title: "Carbohydrates, Glycosidic Bonds & Nucleic Acids", src: "Macro slides p.40–48",
      html: "" },
    { t: "q", id: "M6", src: "AC81", core: true, keep: true,
      q: "Which of the following substances has glycosidic bonds?",
      o: ["Heparin", "Estrogen", "Collagen", "mRNA", "Glycerol"],
      a: 0,
      ex: "Heparin is a sulfated glycosaminoglycan (carbohydrate polymer of repeating disaccharides) whose sugar units are joined by O-glycosidic bonds. Estrogen (steroid), collagen (peptide bonds), mRNA (phosphodiester backbone), and glycerol (trihydric alcohol) are not carbohydrate polymers." },

    { t: "c", id: "M-C4", title: "Lipids, Protein Functions & Supramolecular Assembly", src: "Macro slides p.37–38, 49–60",
      html: CVS.fig("m-myelin", "Lipid-rich axonal wrapping enabling rapid saltatory nerve conduction", "macro", 53) },
    { t: "q", id: "M7", src: "AC75 · AC81 · AC82", core: true, keep: true,
      q: "Which of the following is NOT the basic function of proteins?",
      o: [
        "Electrical and mechanical insulator",
        "Cell signal receptors",
        "Reaction catalysts",
        "Transport intracellular vesicles",
        "Reserve energy for liver to maintain blood glucose levels"
      ],
      a: 0,
      ex: "Electrical insulation (myelin sheath lipids) and mechanical/thermal insulation (adipose triacylglycerols) are signature functions of LIPIDS, not proteins (Macro slides p.37, 52–53). During fasting after glycogen runs out, muscle proteins do provide amino acids for hepatic gluconeogenesis to maintain blood glucose. AC75 asked the same idea and keyed “primary source of energy”, with cell movement, regulation of metabolism, catalysis and defence against bacteria as true protein functions. AC82 asked “What is not the primary function of proteins?” with three options recalled: electrical insulator (key), signaling molecules, and reserve energy for liver." },
    { t: "tf", id: "M8", src: "Macro slides p.58–60", core: false,
      q: "Supramolecular complexes such as ribosomes, chromatin, membranes, and cytoskeletal filaments self-assemble primarily via non-covalent interactions.",
      a: true,
      ex: "True. While individual monomers join by covalent bonds (peptide, glycosidic, ester, phosphodiester), large supramolecular assemblies hold their subunits together through non-covalent bonds." }
  ]
});
