/* AC82 items that no older question in the deck matches (ACetoacetate 82, Part I Cell Biology): placed after the concept each tests by CVS.after. */

CVS.after("M-C3", [
  { id: "M21", src: "AC82", core: false, keep: true,
    q: "Which of the following can glycosidic bonds be found?",
    o: [
      "Phosphatidylserine",
      "Insulin",
      "tRNA",
      "Hyaluronic acid"
    ],
    a: 3,
    flag: "Each tRNA nucleotide also has an N-glycosidic bond between its base and ribose. The keyed answer is the molecule whose building blocks are joined to each other by glycosidic bonds.",
    ex: "Hyaluronic acid is a glycosaminoglycan, a large polysaccharide (Macro slide p.42) whose sugar units are joined by O-glycosidic bonds (Macro slide p.41). Phosphatidylserine is built with ester and phosphodiester bonds, insulin with peptide and disulfide bonds, and the tRNA backbone with phosphodiester bonds." }
]);

CVS.after("O-C5", [
  { id: "O13", src: "AC82", core: false, keep: true,
    q: "A 1-year-old infant presents with profound muscle weakness, seizures, and facial deformity, and laboratory testing reveals dangerously elevated very-long-chain fatty acids. Which organelle function is absent or found at low levels?",
    o: [
      "Mitochondria",
      "Peroxisome",
      "Endoplasmic reticulum",
      "Lysosome",
      "Nucleus"
    ],
    a: 1,
    ex: "Peroxisomes shorten very-long-chain fatty acids (Organelles slide p.38), so peroxisome deficiency makes VLCFA accumulate (Organelles slide p.39). Weak muscles, seizures and an abnormal face in an infant with high VLCFA fit Zellweger syndrome (Protein Sorting slide p.22)." }
]);

CVS.after("A-C5", [
  { id: "A12", src: "AC82", core: false, keep: true,
    q: "Collagen is a trimeric protein made up of 2 subunits encoded by the COL5A1 gene and 1 subunit encoded by the COL5A2 gene. A patient is heterozygous for a loss-of-function mutation in the COL5A1 gene while his COL5A2 gene is normal. Given that all three subunits are essential to its function, what is the probability that a functional collagen molecule is successfully synthesized in this patient?",
    o: [
      "12.5%",
      "25%",
      "50%",
      "75%",
      "100%"
    ],
    a: 0,
    flag: "The AC82 key is 12.5%, but the recalled stem gives 25%: only the two COL5A1 subunits can be defective, so ½ × ½ = 25%. 12.5% (½ × ½ × ½) needs all three subunits to come from the mutated gene, as in Case 2 (type III collagen, COL3A1). In the exam, count the subunits that come from the mutated gene.",
    ex: "Each subunit from the heterozygous gene has a ½ chance of being normal, and all of them must be normal. The recalled key is 12.5% = (½)³, which treats all three subunits as coming from the mutated gene." }
]);

CVS.after("G-C1", [
  { id: "G18", src: "AC82", core: false, keep: true,
    q: "Which of the following best describes the state of DNA when it becomes highly condensed in preparation for cell division (cell cycle)?",
    o: [
      "Euchromatin",
      "Heterochromatin",
      "Nucleosome",
      "Chromatin",
      "Chromosome"
    ],
    a: 1,
    flag: "The AC82 key is heterochromatin. Choice E is also defensible, because the mitotic chromosome is the most condensed form of DNA. Read the stem: “state of DNA” points to the chromatin state, heterochromatin.",
    ex: "Heterochromatin is the highly condensed, transcriptionally inactive state of chromatin; euchromatin is the less condensed, active state (Gene Expression V slide p.27)." }
]);

CVS.after("R-C3", [
  { id: "R20", src: "AC82", core: false, keep: true,
    q: "What can be found in eukaryotes but not in prokaryotes?",
    o: [
      "Ribosomes binding to endoplasmic reticulum",
      "Shine-Dalgarno sequence",
      "Coupling of transcription and translation",
      "fMet as the first amino acid"
    ],
    a: 0,
    flag: "AC82 recalled only choices A and B. Choices C and D were added from the Gene Expression IV and Macromolecules slides.",
    ex: "Eukaryotic ribosomes making secreted and membrane proteins bind the rough ER (GE IV slide p.3); prokaryotes have no ER. The Shine-Dalgarno sequence and tRNAfMet belong to prokaryotic initiation (GE IV slide p.9)." }
]);
