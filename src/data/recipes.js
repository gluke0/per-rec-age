// Cheffy recipes. Add a recipe by adding an entry here;
// image is a path under src/assets/food/. draft:true hides a card.
export const sections = [
  {
    "id": "starter",
    "label": "Antipasti",
    "recipes": [
      {
        "title": "Antipasto Rosso",
        "keywords": "antipasto rosso tonno",
        "image": "starter/antipasto-rosso.webp",
        "alt": "Antipasto Rosso",
        "badges": [
          {
            "class": "leg-f inf-r-mar",
            "label": "P"
          }
        ],
        "ingredients": [
          "Giardiniera",
          "Tonno in scatola",
          "Concentrato di pomodoro"
        ],
        "process": [
          "Scolare, risciacquare e sminuzzare la giardiniera.",
          "Unire tonno, giardiniera e concentrato di pomodoro a piacimento."
        ],
        "cook": [
          {
            "icon": "ri-fridge-line",
            "text": "Conservare in frigorifero."
          }
        ]
      },
      {
        "title": "Patè Di Vitello",
        "keywords": "patè pate di vitello carne",
        "image": "starter/pate-vitello.webp",
        "alt": "Patè Di Vitello",
        "badges": [
          {
            "class": "leg-m inf-r-mar",
            "label": "C"
          }
        ],
        "ingredients": [
          "200g carne di vitello",
          "200g fegato di vitello",
          "200g prosciutto crudo",
          "Latte",
          "4 foglie di erba salvia",
          "1/2 bicchiere di marsala secco",
          "100g burro",
          "Gelatina"
        ],
        "process": [
          "Tagliare il vitello, il fegato e il prosciutto a pezzetti e coprire il tutto per 2 ore con del latte.",
          "Sgocciolare dal latte, che deve essere conservato, e far rosolare con un pezzetto di burro per 15 minuti.",
          "Aggiungere il latte con foglie di salvia e marsala e lasciare cuocere per 20 minuti.",
          "Frullare tutti gli ingredienti, aggiungendo i 100g di burro fino ad ottenere un composto omogeneo.",
          "Mettere la gelatina sul fondo di uno stampo e, una volta solidificata, versare il patè."
        ],
        "cook": [
          {
            "icon": "ri-fridge-line",
            "text": "Conservare in frigorifero."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Per facilitare la frullatura è possibile aggiungere un passaggio con il passaverdure."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "A piacere coprire con gelatina una volta versato il patè."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Togliere dal frigorifero 30 minuti prima del consumo per facilitare l'estrazione dallo stampo."
          }
        ]
      },
      {
        "title": "Tarte Tatin Cipolla",
        "keywords": "dischi tarte tatin sfoglia cipolla",
        "image": "starter/tartetatin-cipolla.webp",
        "alt": "Tarte Tatin Cipolla",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          }
        ],
        "ingredients": [
          "Pasta sfoglia",
          "Cipolla di Tropea",
          "Miele",
          "Olio EVO",
          "Aceto balsamico",
          "Sale",
          "Uovo"
        ],
        "process": [
          "Tagliare a fette sottili la cipolla.",
          "Stendere un foglio di carta da forno in una teglia e creare delle macchie con un filo di olio, 4 gocce di aceto balsamico, un cucchiaino di miele e un pizzico di sale.",
          "Disporre le fette di cipolla in modo da coprire la macchia appena creata e, successivamente, disporre un cerchio di pasta sfoglia a coprire la cipolla.",
          "Bucare con una forchetta la pasta soglia, spennellare con uovo e infornare."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Circa 15 minuti a 180°C."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Possibilità di aggiungere un cucchiaio di stracciatella in uscita dal forno."
          }
        ]
      },
      {
        "title": "Uovo Fondente",
        "keywords": "uovo fondente uova vegetariana",
        "image": "starter/uovo-fondente.webp",
        "alt": "Uovo Fondente",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          },
          {
            "class": "leg-af inf-r-mar",
            "label": "AF"
          }
        ],
        "ingredients": [
          "Uova",
          "Olio EVO",
          "Sale",
          "Pepe"
        ],
        "process": [
          "Prendere un pirottino di alluminio, spennellare fondo e pareti con olio di oliva e spolverare con sale e pepe.",
          "Rompere l'uovo all'interno, aggiungere pizzico di sale e pepe ed infornare."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere per 6/7 min a 160ºC."
          }
        ]
      }
    ]
  },
  {
    "id": "first",
    "label": "Primi",
    "recipes": [
      {
        "title": "Insalata Di Farro",
        "keywords": "farro insalata pomodorini tonno mozzarella",
        "image": "first/insalata-farro.webp",
        "alt": "Insalata Di Farro",
        "badges": [
          {
            "class": "leg-f inf-r-mar",
            "label": "P"
          }
        ],
        "ingredients": [
          "Farro",
          "Pomodorini",
          "Tonno",
          "Mozzarella",
          "Capperi",
          "Olive",
          "Olio EVO",
          "Sale",
          "Pepe",
          "Origano"
        ],
        "process": [
          "Cuocere il farro, scolare e stendere su un panno per raffreddarlo.",
          "Tagliare pomodorini, olive e mozzarella a piacere, unire al farro in un contenitore e aggiungere olio EVO.",
          "Aggiungere tonno e capperi a piacere, salare, pepare, una spruzzata di origano e porre in frigorifero."
        ],
        "cook": [
          {
            "icon": "ri-fridge-line",
            "text": "Conservare in frigorifero."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Quantità e ingredienti possono variare a piacimento."
          }
        ]
      },
      {
        "title": "Lasagne Al Pesto",
        "keywords": "lasagne al pesto",
        "image": "first/lasagne-pesto.webp",
        "alt": "Lasagne Al Pesto",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          }
        ],
        "ingredients": [
          "Pasta per lasagne",
          "Pesto",
          "Besciamella"
        ],
        "process": [
          "Rivestire il fondo della teglia con besciamella.",
          "Adagiare uno strato di pasta e coprire con besciamella e pesto.",
          "Ripetere l'operazione fino a raggiungere il numero di strati desiderati."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere a 180°C per circa 30 minuti. Il tempo di cottura può variare a seconda dello spessore della lasagna."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "3 parti di besciamella per 1 parte di pesto è la proporzione consigliata."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Si consiglia un numero di strati tra 6 e 8."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Possibilità di spolverare ogni strato con formaggio grattuggiato."
          }
        ]
      },
      {
        "title": "Pasta Con Bottarga",
        "keywords": "pasta con bottarga",
        "image": "first/pasta-bottarga.webp",
        "alt": "Pasta Con Bottarga",
        "badges": [
          {
            "class": "leg-f inf-r-mar",
            "label": "P"
          }
        ],
        "ingredients": [
          "Pasta",
          "Bottarga di muggine",
          "Aglio",
          "Olio EVO",
          "Sale"
        ],
        "process": [
          "In una pentola mettere olio EVO e soffriggere l'aglio.",
          "Rimuovere aglio, spegnere il fuoco, aggiungere la bottarga grattuggiata e mescolare per qualche secondo.",
          "Cuocere la pasta, scolarla e versarla nella padella con il condimento, mescolare bene e servire."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere la pasta secondo le indicazioni o a piacimento."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Possibilità di finire con bottarga, prezzemolo e un giro d'olio una volta impiattata."
          }
        ]
      },
      {
        "title": "Pasta GBP",
        "keywords": "pasta gbp grana formaggio pepe burro vegetariana",
        "image": "first/pasta-gbp.webp",
        "alt": "Pasta GBP",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          }
        ],
        "ingredients": [
          "Pasta",
          "Formaggio grattuggiato",
          "Pepe nero",
          "Burro"
        ],
        "process": [
          "Mettere burro a temperatura ambiente, formaggio grattuggiato e pepe in un contenitore.",
          "Mischiare e versare la pasta, non scolata completamente, una volta cotta.",
          "Mescolare la pasta."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere la pasta secondo le indicazioni del produttore o a piacimento."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Terminare con una macinata di pepe nero e una spolverata di formaggio grattuggiato a piacimento."
          }
        ]
      }
    ]
  },
  {
    "id": "mainfood",
    "label": "Secondi",
    "recipes": [
      {
        "title": "Feta In Pasta Fillo",
        "keywords": "feta pasta fillo miele sesamo formaggio vegetariana",
        "image": "mainfood/feta-pastafillo.webp",
        "alt": "Feta Con Pasta Fillo",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          },
          {
            "class": "leg-af inf-r-mar",
            "label": "AF"
          }
        ],
        "ingredients": [
          "Feta",
          "Pasta fillo",
          "Olio EVO",
          "Semi di sesamo",
          "Miele"
        ],
        "process": [
          "Spennellare con l'olio 3 fogli di pasta fillo e sovrapporre l'uno all'altro.",
          "Tagliare la feta trasversalmente e disporne metà al centro della pasta fillo.",
          "Avvolgere la feta con la pasta fillo e, se necessario, tagliare la pasta in eccesso.",
          "Mettere in friggitrice ad aria, spennellare la superficie con olio e aggiungere i semi di sesamo."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere per 15/17 min a 180ºC."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "A piacere aggiungere miele in superficie a cottura ultimata."
          }
        ]
      },
      {
        "title": "Mozzarella In CarrozzAria",
        "keywords": "mozzarella in carrozza fritto friggitrice aria",
        "image": "mainfood/mozzarella-carrozza.webp",
        "alt": "Mozzarella In Carrozza",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          },
          {
            "class": "leg-af inf-r-mar",
            "label": "AF"
          }
        ],
        "ingredients": [
          "Mozzarella",
          "Uova",
          "Pangrattato",
          "Farina",
          "Sale"
        ],
        "process": [
          "Tagliare a fette di circa 1cm la mozzarella.",
          "Preparare 3 piatti: uno con la farina, uno con le uova sbattute e uno con il pangrattato.",
          "Passare le fette di mozzarella prima nella farina, poi nell'uovo e infine nel pangrattato.",
          "Ripassare nell'uovo e nel pangrattato se si vuole una panatura più spessa.",
          "Mettere in friggitrice ad aria, con carta da forno apposita e cuocere."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere 4 minuti a 180°C, girare e cuocere per altri 3 minuti a 200°C."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "È consigliato l'uso del panetto di mozzarella."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Possibilità di aggiungere un po' di farina di mais al pan grattato per una panatura più croccante."
          }
        ]
      },
      {
        "title": "Pollo Saporito PAZ",
        "keywords": "pollo saporito paz carne",
        "image": "mainfood/pollo-paz.webp",
        "alt": "Pollo Saporito PAZ",
        "badges": [
          {
            "class": "leg-m inf-r-mar",
            "label": "C"
          }
        ],
        "ingredients": [
          "Petto di pollo",
          "Olio EVO",
          "Mix di erbe",
          "Sale",
          "Paprika",
          "Zenzero in polvere"
        ],
        "process": [
          "Preparare il petto di pollo in pezzi della grandezza desiderata e porre in padella.",
          "Scaldare la padella, porre il pollo, oliare, speziare e ripetere l'operazione su entrambi i lati."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere fino al livello di cottura desiderato."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Il mix di erbe e sale può essere sostituito da Ariosto per carne."
          }
        ]
      },
      {
        "title": "Salame Di Tonno",
        "keywords": "salame di tonno tonno capperi limone pesce",
        "image": "mainfood/salame-tonno.webp",
        "alt": "Salame Di Tonno",
        "badges": [
          {
            "class": "leg-f inf-r-mar",
            "label": "P"
          }
        ],
        "ingredients": [
          "",
          "",
          "",
          "",
          ""
        ],
        "process": [
          ">"
        ],
        "cook": [],
        "draft": true
      },
      {
        "title": "Salmone Saporito In Padella",
        "keywords": "salmone saporito in padella spezie pesce",
        "image": "mainfood/salmone-saporito.webp",
        "alt": "Salmone Saporito In Padella",
        "badges": [
          {
            "class": "leg-f inf-r-mar",
            "label": "P"
          }
        ],
        "ingredients": [
          "Trancio di salmone",
          "Spezie"
        ],
        "process": [
          "Scaldare una padella antiaderente a fuoco medio e porre il salmone dalla parte della pelle.",
          "Speziare e lasciare cuocere a fuoco medio qualche minuto.",
          "Girare il salmone, speziare e lasciare cuocere fino ad ottenere una leggera crosticina.",
          "Scottare ogni lato del trancio e terminare di cuocere fino a piacimento utilizzando la pelle come protezione."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere fino al livello di cottura desiderato."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Come mix di spezie consiglio Ariosto per pesce."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Per terminare la cottura è possibile abbassare la fiamma."
          }
        ]
      },
      {
        "title": "Tonno Teriyaki",
        "keywords": "tonno teriyaki pesce",
        "image": "mainfood/tonno-teriyaki.webp",
        "alt": "Tonno Teriyaki",
        "badges": [
          {
            "class": "leg-f inf-r-mar",
            "label": "P"
          }
        ],
        "ingredients": [
          "Filetto di tonno a fette",
          "Salsa teriyaki"
        ],
        "process": [
          "Scaldare la padella e mettere le fette di tonno.",
          "Aggiungere la salsa teriyaki e cuocere per 30 secondi.",
          "Girare le fette, aggiungere la salsa, cuocere per altri 30 secondi e servire."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "I tempi di cottura viariano in base al grado di cottura desiderato."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "È possibile scaldare ulteriore salsa teriyaki semi di sesamo da aggiungere in superficie."
          }
        ]
      }
    ]
  },
  {
    "id": "side",
    "label": "Contorni",
    "recipes": [
      {
        "title": "Pane Pita Libanese",
        "keywords": "pane pita libanese vegetariana",
        "image": "side/pane-pita-libanese.webp",
        "alt": "Pane Pita Libanese",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          }
        ],
        "ingredients": [
          "500g farina",
          "300ml acqua",
          "150ml latte",
          "1 cucchiaino di zucchero",
          "10g sale",
          "1 cucchiaio olio EVO",
          "12g lievito di birra fresco"
        ],
        "process": [
          "Sciogliere il lievito in acqua tiepida e poi unire a farina, olio e zucchero.",
          "Cominciare ad impastare aggiungendo l'acqua rimanente poco alla volta.",
          "Aggiungere il sale e continuare a lavorare per qualche minuto una volta completato l'impasto.",
          "Porre impasto in una ciotola e lasciare lievitare fino a raddoppio, circa 2 ore.",
          "Dividere l'impasto in 8 porzioni, stenderlo in sfoglie di circa 20cm di diametro e procedere con la cottura."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere 3 minuti per lato, o fino a gonfiore, in una padella appena oliata."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Coprire con un canovaccio una volta cotte."
          }
        ]
      },
      {
        "title": "Polenta Croccante",
        "keywords": "polenta croccante vegetariana",
        "image": "side/polenta-croccante.webp",
        "alt": "Polenta Croccante",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          },
          {
            "class": "leg-af inf-r-mar",
            "label": "AF"
          }
        ],
        "ingredients": [
          "Polenta"
        ],
        "process": [
          "Tagliare la polenta fredda, o un panetto già pronto, a fette di circa mezzo centimetro.",
          "Disporre le fette nella teglia della friggitrice ad aria."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere per 25/30 min a 200ºC girando a metà cottura."
          }
        ]
      },
      {
        "title": "Pomodorini Confit",
        "keywords": "pomodorini confit vegetariana vegana",
        "image": "side/pomodorini-confit.webp",
        "alt": "Pomodorini Confit",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          },
          {
            "class": "leg-veg inf-r-mar",
            "label": "VEG"
          },
          {
            "class": "leg-af inf-r-mar",
            "label": "AF"
          }
        ],
        "ingredients": [
          "Pomodorini ciliegino",
          "Olio EVO",
          "Sale",
          "Origano",
          "Zucchero di canna"
        ],
        "process": [
          "Lavare i pomodorini, tagliarli a metà e metterli in una ciotola con olio EVO, un pizzico di sale e origano.",
          "Una volta mescolato delicatamente, adagiare i pomodirini, uno ad uno, sulla teglia della friggitrice ad aria con la polpa rivolta verso l'alto.",
          "Aggiungere qualche granello di zucchero di canna per aiutare la caramelizzazione e cuocere."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere per 25 minuti a 160°."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Per un risultato più dolce, aggiungere un po' di zucchero di canna anche nella ciotola."
          }
        ]
      },
      {
        "title": "Radicchio Al Forno",
        "keywords": "radicchio al forno vegetariana vegana",
        "image": "side/radicchio-forno.webp",
        "alt": "Radicchio Forno",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          },
          {
            "class": "leg-veg inf-r-mar",
            "label": "VEG"
          }
        ],
        "ingredients": [
          "Radicchio",
          "Olio EVO",
          "Sale"
        ],
        "process": [
          "Lavare il radicchio, tagliarlo in quarti per il lungo e metterlo in una teglia con carta da forno.",
          "Cospargere con olio EVO, salare e infornare."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere per 15/20 min a 180ºC girandolo più volte."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Aggiungere un filo di olio EVO in uscita."
          }
        ]
      }
    ]
  },
  {
    "id": "dessert",
    "label": "Dolci",
    "recipes": [
      {
        "title": "Crostata",
        "keywords": "crostata frolla marmellata dolce torta",
        "image": "dessert/crostata.webp",
        "alt": "Crostata",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          }
        ],
        "ingredients": [
          "400g farina",
          "200g zucchero",
          "200g burro",
          "5 tuorli",
          "Pizzico di sale",
          "2 bustine di vanilina",
          "1 lievito Bertolini"
        ],
        "process": [
          ">"
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere per 45 minuti a 180°."
          }
        ],
        "draft": true
      },
      {
        "title": "Crostata",
        "keywords": "crostata frolla marmellata dolce torta",
        "image": "dessert/crostata-2.webp",
        "alt": "Crostata-2",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          }
        ],
        "ingredients": [
          "300g farina",
          "100g zucchero",
          "150g burro",
          "2 tuorli",
          "Pizzico di sale",
          "1 cucchiaio di marsala",
          "1/2 bustina di lievito Bertolini",
          "Scorza di limone"
        ],
        "process": [
          ">"
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere per 25 minuti a 190°."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Controllare più volte durante la cottura."
          }
        ],
        "draft": true
      },
      {
        "title": "Gelato Ai Datteri",
        "keywords": "gelato datteri latter shake milkshake",
        "image": "dessert/gelato-datteri.webp",
        "alt": "Gelato Ai Datteri",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          }
        ],
        "ingredients": [
          "130g gelato alla panna",
          "100ml latte",
          "35g datteri"
        ],
        "process": [
          "Mettere nel frullatore il gelato, il latte e i datteri sminuzzati.",
          "Frullare il tutto fino ad ottenere un composto omogeneo."
        ],
        "cook": [
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Se i datteri non sono morbidi, metterli in ammollo in acqua calda per 10 minuti prima di frullarli."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Variare il dosaggio di latte e gelato per la consistenza desiderata."
          }
        ]
      },
      {
        "title": "Mela CC",
        "keywords": "mela cc frutta secca dolce salutare cannella zucchero canna",
        "image": "dessert/mela-cc.webp",
        "alt": "Mela CC",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          },
          {
            "class": "leg-veg inf-r-mar",
            "label": "VEG"
          },
          {
            "class": "leg-af inf-r-mar",
            "label": "AF"
          }
        ],
        "ingredients": [
          "Mele Renetta",
          "Zucchero di canna",
          "Cannella"
        ],
        "process": [
          "Lavare la mela, tagliarla a metà, togliere il torsolo e un po' della polpa centrale.",
          "Spolverare con cannella e zucchero di canna.",
          "Porre le cestello della friggitrice ad aria."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere per circa 20 minuti a 180° in friggitrice ad aria."
          }
        ]
      },
      {
        "title": "Mela Ripiena Di Frutta Secca",
        "keywords": "mela ripiena frutta secca dolce salutare",
        "image": "dessert/mela-frutta-secca.webp",
        "alt": "Mela Ripiena Di Frutta Secca",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          },
          {
            "class": "leg-af inf-r-mar",
            "label": "AF"
          }
        ],
        "ingredients": [
          "Mele Renetta",
          "Frutta secca",
          "Miele",
          "Zucchero di canna",
          "Cannella"
        ],
        "process": [
          "Lavare le mele, tagliarle a metà, togliere il torsolo e un po' della polpa centrale.",
          "Tritare la frutta secca e metterla in una ciotola con un po' di miele, cannella, zucchero di canna e mischiare il tutto.",
          "Riempire le mele e porre le cestello della friggitrice senza carta."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere per circa 15 minuti a 150° in friggitrice ad aria."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Possibilità di aggiungere la frutta secca che si desidera, uvetta, biscotti o amaretti sbriciolati."
          }
        ]
      },
      {
        "title": "Sbrisolona Vegana",
        "keywords": "torta sbrisolona mandorle vegana margarina dolce",
        "image": "dessert/sbrisolona-vegana.webp",
        "alt": "Sbrisolona Vegana",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          },
          {
            "class": "leg-veg inf-r-mar",
            "label": "VEG"
          }
        ],
        "ingredients": [
          "200g farina",
          "100g zucchero",
          "100g margarina",
          "100g mandorle",
          "1 pizzico di sale"
        ],
        "process": [
          "Tritare grossolanamente le mandorle con la pelle.",
          "Unire in una ciotola farina, zucchero, margarina, mandorle, sale e amalgamare il tutto.",
          "Ottenuto un composto omogeneo stenderlo in una teglia con carta da forno ed infornare."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere per 30 minuti a 180°."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Aggiungere mandorle in superficie come decorazione prima della cottura."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Spolverare con zucchero a velo prima di mangiarla."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Possibiltà di sostituire le mandorle con altra frutta secca a piacere."
          }
        ]
      },
      {
        "title": "Sigari Di Pasta Fillo",
        "keywords": "sigari pasta fillo nutella dolce",
        "image": "dessert/sigari-pasta-fillo.webp",
        "alt": "Sigari di Pasta Fillo",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          }
        ],
        "ingredients": [
          "Pasta fillo",
          "Nutella",
          "Burro",
          "Zucchero a velo"
        ],
        "process": [
          "Tagliare il foglio di pasta fillo a metà per il lato lungo.",
          "Spennellare il foglio con del burro fuso e porre una striscia di Nutella in una delle estremità.",
          "Arrotolare la pasta fillo su se stessa fino ad ottenere un sigaro.",
          "Spennellare con del burro fuso in superficie ed infornare.",
          "Una volta cotti, spolverare con zucchero a velo a piacimento."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Circa 8 minuti a 200°C."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "La Nutella può essere sostituita con una crema al pistacchio."
          }
        ]
      },
      {
        "title": "Tiramisù",
        "keywords": "tiramisu tiramisù dolce torta",
        "image": "dessert/tiramisu.webp",
        "alt": "Tiramisu",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          }
        ],
        "ingredients": [
          ""
        ],
        "process": [
          "> ."
        ],
        "cook": [
          {
            "icon": "ri-fridge-line",
            "text": "."
          }
        ],
        "draft": true
      },
      {
        "title": "Torta Al Cocco",
        "keywords": "torta al cocco dolce",
        "image": "dessert/torta-cocco.webp",
        "alt": "Torta Al Cocco",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          }
        ],
        "ingredients": [
          "200g farina di cocco",
          "100g biscotti secchi",
          "100g zucchero",
          "100g cioccolato fondente",
          "80g burro",
          "2 uova"
        ],
        "process": [
          "Sbattere le uova con zucchero ed aggiungere il burro sciolto e lasciato raffreddare.",
          "Aggiungere successivamente la farina di cocco, i biscotti precedentemente tritati al mixer e amalgamare il tutto.",
          "Stendere il composto in un piatto e mettere in frigorifero per 30 minuti.",
          "Sciogliere il cioccolato e spalparlo sulla base.",
          "Riporre in frigorifero per almeno 3 ore prima del consumo."
        ],
        "cook": [
          {
            "icon": "ri-fridge-line",
            "text": "Lasciare in frigorifero per almeno 3 ore."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Spolverare con della farina di cocco."
          }
        ]
      },
      {
        "title": "Torta Al Cioccolato",
        "keywords": "torta cioccolato fondente dolce",
        "image": "dessert/torta-cioccolato.webp",
        "alt": "Torta Al Cioccolato",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          }
        ],
        "ingredients": [
          "200g cioccolato fondente",
          "100g burro",
          "3 cucchiai di farina",
          "6 cucchiai di zucchero",
          "3 uova",
          "1 bustina di vanilina"
        ],
        "process": [
          "Tritare finemente il cioccolato e metterlo in una terrina con zucchero, burro, farina e vanillina.",
          "Sciogliere a bagnomaria e una volta freddo, aggiungere 3 tuorli.",
          "Montare gli albumi a neve ed incorporarli successivamente nel composto di cioccolato.",
          "Versare l'impasto in una teglia precedentemente imburrata e infornare."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere per 30 minuti a 180°."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Una volta fredda spolverare con zucchero a velo."
          }
        ]
      },
      {
        "title": "Torta Di Rose",
        "keywords": "torta di rose dolce",
        "image": "dessert/torta-rose.webp",
        "alt": "Torta Di Rose",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          }
        ],
        "ingredients": [
          "500g farina",
          "5 tuorli",
          "3 cucchiai di zucchero",
          "4 cucchiai di olio d'oliva",
          "1 pizzico di sale",
          "1/2 cucchiaino di bicarbonato",
          "50g lievito",
          "1/2 bicchiere latte",
          "200g burro",
          "200g zucchero",
          "uvetta"
        ],
        "process": [
          ">"
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere per 50 minuti a 170°."
          }
        ],
        "draft": true
      },
      {
        "title": "Torta Mars",
        "keywords": "torta mars dolce",
        "image": "dessert/torta-mars.webp",
        "alt": "Torta Mars",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          }
        ],
        "ingredients": [
          "4/5 Mars",
          "Coco Pops o riso soffiato",
          "20g burro"
        ],
        "process": [
          "Mettere il burro e i Mars in padella, far sciogliere fino ad ottenere un composto omogeneo e togliere dal fuoco.",
          "Aggiungere i Coco Pops o riso soffiato a pioggia incorporando man mano fino alla consistenza desiderata.",
          "Versare il composto su carta da forno, schiacchiare a piacimento e lasciare raffreddare a temperatura ambiente."
        ],
        "cook": [
          {
            "icon": "ri-fridge-line",
            "text": "Conservare a temperatura ambiente."
          }
        ]
      },
      {
        "title": "Torta Sbrisolona",
        "keywords": "torta sbrisolona mandorle dolce",
        "image": "dessert/torta-sbrisolona.webp",
        "alt": "Torta Sbrisolona",
        "badges": [
          {
            "class": "leg-v inf-r-mar",
            "label": "V"
          }
        ],
        "ingredients": [
          "200g farina",
          "100g zucchero",
          "100g burro",
          "100g mandorle",
          "1 pizzico di sale"
        ],
        "process": [
          "Tritare grossolanamente le mandorle con la pelle.",
          "Unire in una ciotola farina, zucchero, burro sciolto e raffreddato, mandorle, sale e amalgamare il tutto.",
          "Ottenuto un composto omogeneo stenderlo in una teglia con carta da forno ed infornare."
        ],
        "cook": [
          {
            "icon": "ri-fire-line",
            "text": "Cuocere per 30 minuti a 180°."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Aggiungere mandorle in superficie come decorazione prima della cottura."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Spolverare con zucchero a velo prima di mangiarla."
          },
          {
            "icon": "ri-lightbulb-ai-line",
            "text": "Possibiltà di sostituire le mandorle con altra frutta secca a piacere."
          }
        ]
      }
    ]
  }
];
