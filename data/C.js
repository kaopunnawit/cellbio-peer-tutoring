/* Section C: Control of Gene Expression — Gene Expression V (ge5 46 pp.) */
CVS.add({
  id: "C",
  short: "Gene Control",
  title: "Control of Gene Expression (Gene Expression V)",
  kind: "Lecture",
  blurb: "Prokaryotic lac operon (repressor & CAP-cAMP catabolite repression), eukaryotic epigenetic control (DNA methylation & histone acetylation), alternative splicing, RNA editing, and iron regulation (IRE-BP: ferritin vs TfR).",
  items: [
    { t: "c", id: "C-C1", title: "Prokaryotic lac Operon & Catabolite Repression", src: "Control of Gene Expression slides p.4–17",
      html: CVS.fig("c-lacop", "Structural genes lacZ, lacY, lacA regulated negatively by the operator-binding protein", "ge5", 7) +
            CVS.fig("c-cap", "Positive transcriptional boost when glucose drops and cyclic AMP rises", "ge5", 14) },
    { t: "q", id: "C1", src: "AC82", core: true, keep: true,
      q: "In an experiment, equal amounts of <i>Escherichia coli</i> were introduced into three broths with different solutions: Broth A (100 g of lactose and 100 g of glucose), Broth B (100 g of glucose), and Broth C (100 g of lactose). The broth was left over for 24 hours. After that, the amounts glucose, galactose, and lactose were measured and recorded in the following table. Which of the following best explains why lactose was not metabolized in broth A but was metabolized in broth C?",
      fig: CVS.fig("c-ac82broth", "Sugars left in each broth after 24 hours, from the AC82 paper", "ac82", 17),
      o: [
        "Repressor binds to the operator",
        "Increased alpha-galactosidase production",
        "Decreased adenylate cyclase activity",
        "Decreased beta-galactosidase activity",
        "Increased catabolite activator protein (CAP) activity"
      ],
      a: 2,
      ex: "Both Broth A and Broth C contain lactose (allolactose inactivates the lac repressor in both!). The key difference is high glucose in Broth A, which inhibits adenylate cyclase → low cAMP → no CAP-cAMP binding → catabolite repression keeps lacZ (β-galactosidase) low (GE V slides p.13–16)." },

    { t: "c", id: "C-C2", title: "Eukaryotic Transcriptional & Epigenetic Control", src: "Control of Gene Expression slides p.18–31",
      html: CVS.fig("c-meth", "Epigenetic silencing at promoter dinucleotides recruiting inhibitory protein complexes", "ge5", 28) },
    { t: "q", id: "C2", src: "AC81", core: true, keep: true,
      q: "A patient has hepatocellular carcinoma. Genetic analysis reveals no mutation in tumor suppressor genes, but their transcription is significantly decreased. What is the most likely mechanism?",
      o: [
        "DNA methylation at CpG islands",
        "Histone acetylation",
        "Enhanced recruitment of RNA polymerase",
        "Deletion of enhancer sequences",
        "Increased binding of transcriptional activators"
      ],
      a: 0,
      ex: "Hypermethylation of cytosine bases in promoter CpG islands silences gene transcription epigenetically (without altering the DNA sequence) by blocking transcription factors and recruiting histone deacetylases (GE V slides p.28–29)." },
    { t: "q", id: "C3", src: "AC82", core: true, keep: true,
      q: "Which mechanism increases transcription?",
      o: [
        "mRNA degradation",
        "DNA methylation",
        "Histone acetylation",
        "Histone deacetylation",
        "Alternative splicing"
      ],
      a: 2,
      ex: "Histone acetyltransferases (HATs) add acetyl groups to positively charged lysine tails on histones, neutralizing their charge and weakening histone–DNA attraction to open chromatin (euchromatin) for transcription (GE V slide p.27)." },

    { t: "c", id: "C-C3", title: "Post-Transcriptional Control: Alternative Splicing & RNA Editing", src: "Control of Gene Expression slides p.32–37",
      html: CVS.fig("c-splice", "Tissue-specific exon selection yielding distinct protein isoforms from one pre-mRNA", "ge5", 34) },
    { t: "q", id: "C4", src: "AC81", core: true, keep: true,
      q: "A single gene in a eukaryotic organism is coded into multiple protein isotypes in muscle and brain tissues. What is the most likely mechanism?",
      o: [
        "Alternative splicing of pre-mRNA",
        "Gene duplication",
        "Post-translational modification",
        "DNA methylation",
        "Frameshift mutation"
      ],
      a: 0,
      ex: "Alternative splicing selects different combinations of exons from the same primary transcript (e.g., α-tropomyosin in striated muscle, smooth muscle, and brain), generating multiple tissue-specific protein isoforms from one gene (GE V slide p.34)." },
    { t: "q", id: "C5", src: "AC82", core: false, keep: true,
      q: "Which mechanism explains why a mutant CFTR degrades quickly?",
      o: [
        "mRNA degradation",
        "DNA methylation",
        "Histone acetylation",
        "Histone deacetylation",
        "Alternative splicing"
      ],
      a: 0,
      ex: "Fast loss of a defective transcript is control at the level of mRNA degradation (decay) in the cytoplasm (GE V slides p.39–40). DNA methylation and histone changes act on transcription, and alternative splicing changes which exons are kept." },

    { t: "c", id: "C-C4", title: "mRNA Stability & Iron Regulation (IRE-BP: Ferritin vs TfR)", src: "Control of Gene Expression slides p.38–46",
      html: CVS.fig("c-tfr", "3'-UTR hairpin protection stabilizing uptake receptor transcript when iron is scarce", "ge5", 41) +
            CVS.fig("c-ferritin", "5'-UTR hairpin blockade halting iron-storage protein synthesis during deficiency", "ge5", 43) },
    { t: "q", id: "C6", src: "AC81", core: true, keep: true,
      q: "How does iron-responsive element-binding protein (IRE-BP) regulate translation in a low iron environment?",
      o: [
        "IRE-BP binds to 5' end of ferritin mRNA",
        "IRE-BP binds to 3' end of ferritin mRNA",
        "IRE-BP binds to 5' end of transferrin mRNA",
        "IRE-BP binds to 3' end of transferrin mRNA",
        "IRE-BP degrades ferritin mRNA"
      ],
      a: 0,
      ex: "In LOW iron, active IRE-BP binds the 5'-UTR IRE of ferritin mRNA to BLOCK translation (don't store scarce iron) AND binds the 3'-UTR IRE of transferrin RECEPTOR (TfR) mRNA to block endonuclease cleavage (stabilize mRNA). Note choices C/D say 'transferrin' instead of 'transferrin receptor', and the stem specifically asks about translation (GE V slides p.41–44)." }
  ]
});
