/* =========================================================
   Hardzone – catálogo, busca, carrossel, contador e carrinho
   ========================================================= */
/* ---------- catálogo ----------
   e = emoji (usado quando não há imagem ou o link quebra)
   i = link da IMAGEM (termina em .jpg/.png/.webp) ou "img/arquivo.jpg"
   k = palavras-chave extras para a busca */
const ofertas = [
    {
        n: "Placa de Vídeo GeForce RTX 5070 12GB GDDR7",
        e: "🎮",
        i: "",
        o: 4999.90,
        p: 4199.90,
        r: 5,
        c: 132,
        t: "-16%",
        k: "placa de video gpu nvidia rtx"
    },
    {
        n: "Processador AMD Ryzen 7 7800X3D, 8 Núcleos, AM5",
        e: "🧠",
        i: "",
        o: 2899.90,
        p: 2399.90,
        r: 5,
        c: 481,
        t: "-17%",
        k: "cpu amd ryzen"
    },
    {
        n: "SSD Kingston NV3 1TB M.2 NVMe, Leitura 6000MB/s",
        e: "💾",
        i: "",
        o: 459.90,
        p: 329.90,
        r: 4,
        c: 920,
        t: "-28%",
        k: "armazenamento ssd nvme"
    },
    {
        n: "Memória DDR5 32GB (2x16GB) 6000MHz RGB",
        e: "📼",
        i: "",
        o: 899.90,
        p: 719.90,
        r: 5,
        c: 254,
        t: "-20%",
        k: "ram memoria"
    },
    {
        n: "Monitor Gamer 27'' 180Hz IPS QHD 1ms",
        e: "🖥️",
        i: "",
        o: 1599.90,
        p: 1249.90,
        r: 4,
        c: 310,
        t: "-22%",
        k: "tela display 144hz"
    },
    {
        n: "Cadeira Gamer Alpha Gamer Zeta, Até 120 Kg, Preto e Vermelho - AGZETA-BK-R",
        e: "🪑",
        i: "https://m.media-amazon.com/images/I/51X8MR2Q2CL._AC_SX679_.jpg",
        o: 4999.90,
        p: 4199.90,
        r: 5,
        c: 132,
        t: "-16%",
        k: "cadeira conforto gamer"
    }
];
const maisVendidos = [
    {
        n: "Mouse Gamer Sem Fio 25000 DPI, 8 Botões",
        e: "🖱️",
        i: "",
        o: 399.90,
        p: 299.90,
        r: 5,
        c: 1870,
        t: "-25%",
        k: "periferico wireless"
    },
    {
        n: "Teclado Mecânico TKL Switch Red ABNT2",
        e: "⌨️",
        i: "",
        o: 349.90,
        p: 269.90,
        r: 4,
        c: 1204,
        t: "-23%",
        k: "periferico mecanico"
    },
    {
        n: "Headset Gamer 7.1 Surround USB",
        e: "🎧",
        i: "",
        o: 299.90,
        p: 219.90,
        r: 4,
        c: 760,
        t: "-27%",
        k: "fone audio periferico"
    },
    {
        n: "Fonte 750W 80 Plus Gold Modular",
        e: "🔌",
        i: "",
        o: 799.90,
        p: 629.90,
        r: 5,
        c: 402,
        t: "-21%",
        k: "psu energia"
    },
    {
        n: "Gabinete Gamer Mid Tower Vidro Temperado",
        e: "🗄️",
        i: "",
        o: 449.90,
        p: 349.90,
        r: 4,
        c: 588,
        t: "-22%",
        k: "case caixa"
    }
];
const extras = [
    {
        n: "Placa-Mãe B650M AM5 DDR5 Micro-ATX",
        e: "🧩",
        i: "",
        o: 1099.90,
        p: 899.90,
        r: 4,
        c: 210,
        t: "-18%",
        k: "placa mae motherboard"
    },
    {
        n: "Processador Intel Core i5-14400F, 10 Núcleos, LGA1700",
        e: "🧠",
        i: "",
        o: 1399.90,
        p: 1099.90,
        r: 5,
        c: 640,
        t: "-21%",
        k: "cpu processador"
    },
    {
        n: "Placa de Vídeo Radeon RX 7600 8GB GDDR6",
        e: "🎞️",
        i: "",
        o: 1999.90,
        p: 1649.90,
        r: 4,
        c: 174,
        t: "-18%",
        k: "placa de video gpu amd"
    },
    {
        n: "Water Cooler 240mm RGB, AM5/LGA1700",
        e: "🧊",
        i: "",
        o: 549.90,
        p: 429.90,
        r: 4,
        c: 327,
        t: "-22%",
        k: "cooler refrigeracao watercooler"
    },
    {
        n: "HD 2TB 7200RPM SATA 3,5''",
        e: "💾",
        i: "",
        o: 479.90,
        p: 389.90,
        r: 4,
        c: 845,
        t: "-19%",
        k: "armazenamento hdd disco"
    },
    {
        n: "Notebook Gamer 15,6'' RTX 4050, 16GB RAM, 512GB SSD",
        e: "💻",
        i: "",
        o: 6499.90,
        p: 5599.90,
        r: 4,
        c: 96,
        t: "-14%",
        k: "laptop computador"
    },
    {
        n: "Webcam Full HD 1080p com Microfone",
        e: "📷",
        i: "",
        o: 249.90,
        p: 179.90,
        r: 4,
        c: 402,
        t: "-28%",
        k: "camera stream periferico"
    },
    {
        n: "Mousepad Gamer Extra Grande 90x40cm",
        e: "🖱️",
        i: "",
        o: 129.90,
        p: 89.90,
        r: 5,
        c: 1320,
        t: "-31%",
        k: "periferico mouse pad"
    },
    {
        n: "Cadeira Gamer Reclinável com Apoio Lombar",
        e: "🪑",
        i: "",
        o: 1299.90,
        p: 999.90,
        r: 4,
        c: 288,
        t: "-23%",
        k: "assento escritorio"
    },
    {
        n: "Teclado Gamer Mecânico RGB ABNT2 Switch Blue",
        e: "⌨️",
        i: "",
        o: 399.90,
        p: 319.90,
        r: 5,
        c: 532,
        t: "-20%",
        k: "teclado gamer mecanico rgb periferico"
    },
    {
        n: "Mouse Gamer RGB 12.000 DPI 7 Botões",
        e: "🖱️",
        i: "",
        o: 189.90,
        p: 139.90,
        r: 4,
        c: 918,
        t: "-26%",
        k: "mouse gamer periferico"
    },
    {
        n: "Headset Gamer Surround 7.1 com Microfone",
        e: "🎧",
        i: "",
        o: 349.90,
        p: 279.90,
        r: 5,
        c: 704,
        t: "-20%",
        k: "fone headset audio gamer"
    },
    {
        n: "Braço Articulado para Monitor com Pistão a Gás",
        e: "🦾",
        i: "",
        o: 299.90,
        p: 229.90,
        r: 4,
        c: 186,
        t: "-23%",
        k: "suporte articulado monitor mesa"
    },
    {
        n: "Placa-Mãe B760M DDR5 LGA1700",
        e: "🧩",
        i: "",
        o: 999.90,
        p: 829.90,
        r: 4,
        c: 144,
        t: "-17%",
        k: "placa mae intel motherboard"
    },
    {
        n: "Memória DDR5 16GB 5600MHz",
        e: "📼",
        i: "",
        o: 429.90,
        p: 349.90,
        r: 4,
        c: 319,
        t: "-19%",
        k: "ram memoria ddr5"
    },
    {
        n: "Monitor Gamer 24 polegadas 165Hz IPS",
        e: "🖥️",
        i: "",
        o: 999.90,
        p: 799.90,
        r: 5,
        c: 227,
        t: "-20%",
        k: "monitor tela gamer"
    },
    {
        n: "Gabinete Gamer Aquário Mid Tower RGB",
        e: "🗄️",
        i: "",
        o: 599.90,
        p: 469.90,
        r: 4,
        c: 205,
        t: "-22%",
        k: "gabinete pc case"
    },
    {
        n: "Water Cooler 360mm ARGB",
        e: "🧊",
        i: "",
        o: 799.90,
        p: 649.90,
        r: 5,
        c: 172,
        t: "-19%",
        k: "watercooler cooler refrigeracao"
    }
];
/* ---------- catálogo expandido: mais de 100 novos produtos ---------- */
const produtosAdicionais = [
    {
        n: "GeForce RTX 5060 8GB GDDR7 | Placas de vídeo",
        e: "🎮",
        o: 2506.86,
        p: 2199.0,
        r: 4,
        c: 80,
        t: "-12%",
        k: "placas de vídeo gpu geforce rtx 5060 8gb gddr7"
    },
    {
        n: "GeForce RTX 5060 Ti 16GB GDDR7 | Placas de vídeo",
        e: "🎮",
        o: 3646.86,
        p: 3199.0,
        r: 5,
        c: 217,
        t: "-12%",
        k: "placas de vídeo gpu geforce rtx 5060 ti 16gb gddr7"
    },
    {
        n: "GeForce RTX 5070 Ti 16GB GDDR7 | Placas de vídeo",
        e: "🎮",
        o: 6496.86,
        p: 5699.0,
        r: 4,
        c: 354,
        t: "-12%",
        k: "placas de vídeo gpu geforce rtx 5070 ti 16gb gddr7"
    },
    {
        n: "GeForce RTX 5080 16GB GDDR7 | Placas de vídeo",
        e: "🎮",
        o: 10258.86,
        p: 8999.0,
        r: 5,
        c: 491,
        t: "-12%",
        k: "placas de vídeo gpu geforce rtx 5080 16gb gddr7"
    },
    {
        n: "Radeon RX 7600 XT 16GB | Placas de vídeo",
        e: "🎮",
        o: 2506.86,
        p: 2199.0,
        r: 4,
        c: 628,
        t: "-12%",
        k: "placas de vídeo gpu radeon rx 7600 xt 16gb"
    },
    {
        n: "Radeon RX 7700 XT 12GB | Placas de vídeo",
        e: "🎮",
        o: 3760.86,
        p: 3299.0,
        r: 5,
        c: 765,
        t: "-12%",
        k: "placas de vídeo gpu radeon rx 7700 xt 12gb"
    },
    {
        n: "Radeon RX 7800 XT 16GB | Placas de vídeo",
        e: "🎮",
        o: 4558.86,
        p: 3999.0,
        r: 4,
        c: 902,
        t: "-12%",
        k: "placas de vídeo gpu radeon rx 7800 xt 16gb"
    },
    {
        n: "Radeon RX 7900 GRE 16GB | Placas de vídeo",
        e: "🎮",
        o: 5584.86,
        p: 4899.0,
        r: 5,
        c: 1039,
        t: "-12%",
        k: "placas de vídeo gpu radeon rx 7900 gre 16gb"
    },
    {
        n: "Ryzen 5 5600 6-Core AM4 | Processadores",
        e: "🧠",
        o: 796.86,
        p: 699.0,
        r: 4,
        c: 80,
        t: "-12%",
        k: "processadores cpu ryzen 5 5600 6-core am4"
    },
    {
        n: "Ryzen 5 7600 6-Core AM5 | Processadores",
        e: "🧠",
        o: 1366.86,
        p: 1199.0,
        r: 5,
        c: 217,
        t: "-12%",
        k: "processadores cpu ryzen 5 7600 6-core am5"
    },
    {
        n: "Ryzen 7 7700 8-Core AM5 | Processadores",
        e: "🧠",
        o: 2050.86,
        p: 1799.0,
        r: 4,
        c: 354,
        t: "-12%",
        k: "processadores cpu ryzen 7 7700 8-core am5"
    },
    {
        n: "Ryzen 7 9700X 8-Core AM5 | Processadores",
        e: "🧠",
        o: 2734.86,
        p: 2399.0,
        r: 5,
        c: 491,
        t: "-12%",
        k: "processadores cpu ryzen 7 9700x 8-core am5"
    },
    {
        n: "Ryzen 9 9900X 12-Core AM5 | Processadores",
        e: "🧠",
        o: 3760.86,
        p: 3299.0,
        r: 4,
        c: 628,
        t: "-12%",
        k: "processadores cpu ryzen 9 9900x 12-core am5"
    },
    {
        n: "Intel Core i3-14100F | Processadores",
        e: "🧠",
        o: 796.86,
        p: 699.0,
        r: 5,
        c: 765,
        t: "-12%",
        k: "processadores cpu intel core i3-14100f"
    },
    {
        n: "Intel Core i5-14600KF | Processadores",
        e: "🧠",
        o: 2050.86,
        p: 1799.0,
        r: 4,
        c: 902,
        t: "-12%",
        k: "processadores cpu intel core i5-14600kf"
    },
    {
        n: "Intel Core i7-14700KF | Processadores",
        e: "🧠",
        o: 3190.86,
        p: 2799.0,
        r: 5,
        c: 1039,
        t: "-12%",
        k: "processadores cpu intel core i7-14700kf"
    },
    {
        n: "B550M DDR4 AM4 Micro-ATX | Placas-mãe",
        e: "🧩",
        o: 739.86,
        p: 649.0,
        r: 4,
        c: 80,
        t: "-12%",
        k: "placas-mãe motherboard b550m ddr4 am4 micro-atx"
    },
    {
        n: "X570 ATX Wi-Fi AM4 | Placas-mãe",
        e: "🧩",
        o: 1480.86,
        p: 1299.0,
        r: 5,
        c: 217,
        t: "-12%",
        k: "placas-mãe motherboard x570 atx wi-fi am4"
    },
    {
        n: "A620M DDR5 AM5 | Placas-mãe",
        e: "🧩",
        o: 796.86,
        p: 699.0,
        r: 4,
        c: 354,
        t: "-12%",
        k: "placas-mãe motherboard a620m ddr5 am5"
    },
    {
        n: "B650 ATX Wi-Fi AM5 | Placas-mãe",
        e: "🧩",
        o: 1594.86,
        p: 1399.0,
        r: 5,
        c: 491,
        t: "-12%",
        k: "placas-mãe motherboard b650 atx wi-fi am5"
    },
    {
        n: "B850M DDR5 AM5 | Placas-mãe",
        e: "🧩",
        o: 1366.86,
        p: 1199.0,
        r: 4,
        c: 628,
        t: "-12%",
        k: "placas-mãe motherboard b850m ddr5 am5"
    },
    {
        n: "X870E Wi-Fi 7 AM5 | Placas-mãe",
        e: "🧩",
        o: 3304.86,
        p: 2899.0,
        r: 5,
        c: 765,
        t: "-12%",
        k: "placas-mãe motherboard x870e wi-fi 7 am5"
    },
    {
        n: "H610M DDR4 LGA1700 | Placas-mãe",
        e: "🧩",
        o: 568.86,
        p: 499.0,
        r: 4,
        c: 902,
        t: "-12%",
        k: "placas-mãe motherboard h610m ddr4 lga1700"
    },
    {
        n: "Z790 DDR5 Wi-Fi LGA1700 | Placas-mãe",
        e: "🧩",
        o: 2506.86,
        p: 2199.0,
        r: 5,
        c: 1039,
        t: "-12%",
        k: "placas-mãe motherboard z790 ddr5 wi-fi lga1700"
    },
    {
        n: "DDR4 16GB 3200MHz (2x8GB) | Memórias RAM",
        e: "📦",
        o: 283.86,
        p: 249.0,
        r: 4,
        c: 80,
        t: "-12%",
        k: "memórias ram ram ddr4 16gb 3200mhz (2x8gb)"
    },
    {
        n: "DDR4 32GB 3200MHz (2x16GB) | Memórias RAM",
        e: "📦",
        o: 489.06,
        p: 429.0,
        r: 5,
        c: 217,
        t: "-12%",
        k: "memórias ram ram ddr4 32gb 3200mhz (2x16gb)"
    },
    {
        n: "DDR5 16GB 5600MHz | Memórias RAM",
        e: "📦",
        o: 375.06,
        p: 329.0,
        r: 4,
        c: 354,
        t: "-12%",
        k: "memórias ram ram ddr5 16gb 5600mhz"
    },
    {
        n: "DDR5 32GB 6000MHz RGB | Memórias RAM",
        e: "📦",
        o: 796.86,
        p: 699.0,
        r: 5,
        c: 491,
        t: "-12%",
        k: "memórias ram ram ddr5 32gb 6000mhz rgb"
    },
    {
        n: "DDR5 64GB 6000MHz (2x32GB) | Memórias RAM",
        e: "📦",
        o: 1594.86,
        p: 1399.0,
        r: 4,
        c: 628,
        t: "-12%",
        k: "memórias ram ram ddr5 64gb 6000mhz (2x32gb)"
    },
    {
        n: "DDR5 96GB 6400MHz (2x48GB) | Memórias RAM",
        e: "📦",
        o: 2506.86,
        p: 2199.0,
        r: 5,
        c: 765,
        t: "-12%",
        k: "memórias ram ram ddr5 96gb 6400mhz (2x48gb)"
    },
    {
        n: "SSD NVMe 500GB PCIe 4.0 | SSD e armazenamento",
        e: "💾",
        o: 261.06,
        p: 229.0,
        r: 4,
        c: 80,
        t: "-12%",
        k: "ssd e armazenamento ssd ssd nvme 500gb pcie 4.0"
    },
    {
        n: "SSD NVMe 1TB PCIe 4.0 | SSD e armazenamento",
        e: "💾",
        o: 454.86,
        p: 399.0,
        r: 5,
        c: 217,
        t: "-12%",
        k: "ssd e armazenamento ssd ssd nvme 1tb pcie 4.0"
    },
    {
        n: "SSD NVMe 2TB PCIe 4.0 | SSD e armazenamento",
        e: "💾",
        o: 796.86,
        p: 699.0,
        r: 4,
        c: 354,
        t: "-12%",
        k: "ssd e armazenamento ssd ssd nvme 2tb pcie 4.0"
    },
    {
        n: "SSD NVMe 4TB PCIe 4.0 | SSD e armazenamento",
        e: "💾",
        o: 1708.86,
        p: 1499.0,
        r: 5,
        c: 491,
        t: "-12%",
        k: "ssd e armazenamento ssd ssd nvme 4tb pcie 4.0"
    },
    {
        n: "SSD SATA 480GB 2.5 polegadas | SSD e armazenamento",
        e: "💾",
        o: 226.86,
        p: 199.0,
        r: 4,
        c: 628,
        t: "-12%",
        k: "ssd e armazenamento ssd ssd sata 480gb 2.5 polegadas"
    },
    {
        n: "SSD SATA 1TB 2.5 polegadas | SSD e armazenamento",
        e: "💾",
        o: 432.06,
        p: 379.0,
        r: 5,
        c: 765,
        t: "-12%",
        k: "ssd e armazenamento ssd ssd sata 1tb 2.5 polegadas"
    },
    {
        n: "HD 1TB 7200RPM | SSD e armazenamento",
        e: "💾",
        o: 340.86,
        p: 299.0,
        r: 4,
        c: 902,
        t: "-12%",
        k: "ssd e armazenamento ssd hd 1tb 7200rpm"
    },
    {
        n: "HD 4TB 5400RPM | SSD e armazenamento",
        e: "💾",
        o: 796.86,
        p: 699.0,
        r: 5,
        c: 1039,
        t: "-12%",
        k: "ssd e armazenamento ssd hd 4tb 5400rpm"
    },
    {
        n: "Gamer 24 polegadas 144Hz IPS | Monitores",
        e: "🖥️",
        o: 910.86,
        p: 799.0,
        r: 4,
        c: 80,
        t: "-12%",
        k: "monitores display gamer 24 polegadas 144hz ips"
    },
    {
        n: "Gamer 27 polegadas 165Hz QHD | Monitores",
        e: "🖥️",
        o: 1594.86,
        p: 1399.0,
        r: 5,
        c: 217,
        t: "-12%",
        k: "monitores display gamer 27 polegadas 165hz qhd"
    },
    {
        n: "Gamer 27 polegadas 240Hz IPS | Monitores",
        e: "🖥️",
        o: 2164.86,
        p: 1899.0,
        r: 4,
        c: 354,
        t: "-12%",
        k: "monitores display gamer 27 polegadas 240hz ips"
    },
    {
        n: "Gamer 32 polegadas 165Hz Curvo | Monitores",
        e: "🖥️",
        o: 2278.86,
        p: 1999.0,
        r: 5,
        c: 491,
        t: "-12%",
        k: "monitores display gamer 32 polegadas 165hz curvo"
    },
    {
        n: "UltraWide 34 polegadas 144Hz | Monitores",
        e: "🖥️",
        o: 3190.86,
        p: 2799.0,
        r: 4,
        c: 628,
        t: "-12%",
        k: "monitores display ultrawide 34 polegadas 144hz"
    },
    {
        n: "Office 24 polegadas Full HD IPS | Monitores",
        e: "🖥️",
        o: 682.86,
        p: 599.0,
        r: 5,
        c: 765,
        t: "-12%",
        k: "monitores display office 24 polegadas full hd ips"
    },
    {
        n: "Mecânico Full Size ABNT2 Switch Red | Teclados",
        e: "⌨️",
        o: 340.86,
        p: 299.0,
        r: 4,
        c: 80,
        t: "-12%",
        k: "teclados keyboard mecânico full size abnt2 switch red"
    },
    {
        n: "Mecânico TKL RGB Switch Brown | Teclados",
        e: "⌨️",
        o: 397.86,
        p: 349.0,
        r: 5,
        c: 217,
        t: "-12%",
        k: "teclados keyboard mecânico tkl rgb switch brown"
    },
    {
        n: "Mecânico 60% Wireless RGB | Teclados",
        e: "⌨️",
        o: 454.86,
        p: 399.0,
        r: 4,
        c: 354,
        t: "-12%",
        k: "teclados keyboard mecânico 60% wireless rgb"
    },
    {
        n: "Membrana Gamer RGB ABNT2 | Teclados",
        e: "⌨️",
        o: 147.06,
        p: 129.0,
        r: 5,
        c: 491,
        t: "-12%",
        k: "teclados keyboard membrana gamer rgb abnt2"
    },
    {
        n: "Mecânico Low Profile Wireless | Teclados",
        e: "⌨️",
        o: 568.86,
        p: 499.0,
        r: 4,
        c: 628,
        t: "-12%",
        k: "teclados keyboard mecânico low profile wireless"
    },
    {
        n: "Mecânico Hot Swap 75% RGB | Teclados",
        e: "⌨️",
        o: 660.06,
        p: 579.0,
        r: 5,
        c: 765,
        t: "-12%",
        k: "teclados keyboard mecânico hot swap 75% rgb"
    },
    {
        n: "Gamer 8000 DPI 6 botões RGB | Mouses e mousepads",
        e: "🖱️",
        o: 112.86,
        p: 99.0,
        r: 4,
        c: 80,
        t: "-12%",
        k: "mouses e mousepads mouse gamer 8000 dpi 6 botões rgb"
    },
    {
        n: "Gamer Wireless 16000 DPI | Mouses e mousepads",
        e: "🖱️",
        o: 283.86,
        p: 249.0,
        r: 5,
        c: 217,
        t: "-12%",
        k: "mouses e mousepads mouse gamer wireless 16000 dpi"
    },
    {
        n: "Gamer Wireless 26000 DPI | Mouses e mousepads",
        e: "🖱️",
        o: 511.86,
        p: 449.0,
        r: 4,
        c: 354,
        t: "-12%",
        k: "mouses e mousepads mouse gamer wireless 26000 dpi"
    },
    {
        n: "Ergonômico Vertical USB | Mouses e mousepads",
        e: "🖱️",
        o: 158.46,
        p: 139.0,
        r: 5,
        c: 491,
        t: "-12%",
        k: "mouses e mousepads mouse ergonômico vertical usb"
    },
    {
        n: "Mousepad Speed 80x30cm | Mouses e mousepads",
        e: "🖱️",
        o: 90.06,
        p: 79.0,
        r: 4,
        c: 628,
        t: "-12%",
        k: "mouses e mousepads mouse mousepad speed 80x30cm"
    },
    {
        n: "Mousepad Deskmat 120x60cm | Mouses e mousepads",
        e: "🖱️",
        o: 169.86,
        p: 149.0,
        r: 5,
        c: 765,
        t: "-12%",
        k: "mouses e mousepads mouse mousepad deskmat 120x60cm"
    },
    {
        n: "Headset Gamer P2 com Microfone | Headsets e áudio",
        e: "🎧",
        o: 147.06,
        p: 129.0,
        r: 4,
        c: 80,
        t: "-12%",
        k: "headsets e áudio audio headset gamer p2 com microfone"
    },
    {
        n: "Headset Gamer USB 7.1 RGB | Headsets e áudio",
        e: "🎧",
        o: 261.06,
        p: 229.0,
        r: 5,
        c: 217,
        t: "-12%",
        k: "headsets e áudio audio headset gamer usb 7.1 rgb"
    },
    {
        n: "Headset Wireless 2.4GHz | Headsets e áudio",
        e: "🎧",
        o: 568.86,
        p: 499.0,
        r: 4,
        c: 354,
        t: "-12%",
        k: "headsets e áudio audio headset wireless 2.4ghz"
    },
    {
        n: "Headset Bluetooth com ANC | Headsets e áudio",
        e: "🎧",
        o: 682.86,
        p: 599.0,
        r: 5,
        c: 491,
        t: "-12%",
        k: "headsets e áudio audio headset bluetooth com anc"
    },
    {
        n: "Microfone Condensador USB | Headsets e áudio",
        e: "🎧",
        o: 340.86,
        p: 299.0,
        r: 4,
        c: 628,
        t: "-12%",
        k: "headsets e áudio audio microfone condensador usb"
    },
    {
        n: "Microfone Dinâmico USB/XLR | Headsets e áudio",
        e: "🎧",
        o: 568.86,
        p: 499.0,
        r: 5,
        c: 765,
        t: "-12%",
        k: "headsets e áudio audio microfone dinâmico usb/xlr"
    },
    {
        n: "Caixa de Som 2.1 RGB | Headsets e áudio",
        e: "🎧",
        o: 283.86,
        p: 249.0,
        r: 4,
        c: 902,
        t: "-12%",
        k: "headsets e áudio audio caixa de som 2.1 rgb"
    },
    {
        n: "Braço Articulado a Gás para 17 a 32 polegadas | Acessórios e suportes",
        e: "🦾",
        o: 283.86,
        p: 249.0,
        r: 4,
        c: 80,
        t: "-12%",
        k: "acessórios e suportes accessory braço articulado a gás para 17 a 32 polegadas"
    },
    {
        n: "Suporte Duplo para Monitores | Acessórios e suportes",
        e: "🦾",
        o: 375.06,
        p: 329.0,
        r: 5,
        c: 217,
        t: "-12%",
        k: "acessórios e suportes accessory suporte duplo para monitores"
    },
    {
        n: "Suporte de Mesa para Notebook | Acessórios e suportes",
        e: "🦾",
        o: 112.86,
        p: 99.0,
        r: 4,
        c: 354,
        t: "-12%",
        k: "acessórios e suportes accessory suporte de mesa para notebook"
    },
    {
        n: "Hub USB-C 7 em 1 | Acessórios e suportes",
        e: "🦾",
        o: 215.46,
        p: 189.0,
        r: 5,
        c: 491,
        t: "-12%",
        k: "acessórios e suportes accessory hub usb-c 7 em 1"
    },
    {
        n: "Webcam Full HD com Tampa | Acessórios e suportes",
        e: "🦾",
        o: 204.06,
        p: 179.0,
        r: 4,
        c: 628,
        t: "-12%",
        k: "acessórios e suportes accessory webcam full hd com tampa"
    },
    {
        n: "Webcam 2K com Autofoco | Acessórios e suportes",
        e: "🦾",
        o: 375.06,
        p: 329.0,
        r: 5,
        c: 765,
        t: "-12%",
        k: "acessórios e suportes accessory webcam 2k com autofoco"
    },
    {
        n: "Ring Light 10 polegadas USB | Acessórios e suportes",
        e: "🦾",
        o: 101.46,
        p: 89.0,
        r: 4,
        c: 902,
        t: "-12%",
        k: "acessórios e suportes accessory ring light 10 polegadas usb"
    },
    {
        n: "Cadeira Gamer Reclinável | Acessórios e suportes",
        e: "🦾",
        o: 1138.86,
        p: 999.0,
        r: 5,
        c: 1039,
        t: "-12%",
        k: "acessórios e suportes accessory cadeira gamer reclinável"
    },
    {
        n: "Mid Tower Mesh 3 Fans ARGB | Gabinetes",
        e: "🖥️",
        o: 454.86,
        p: 399.0,
        r: 4,
        c: 80,
        t: "-12%",
        k: "gabinetes case mid tower mesh 3 fans argb"
    },
    {
        n: "Aquário Panorâmico Dual Chamber | Gabinetes",
        e: "🖥️",
        o: 796.86,
        p: 699.0,
        r: 5,
        c: 217,
        t: "-12%",
        k: "gabinetes case aquário panorâmico dual chamber"
    },
    {
        n: "Full Tower E-ATX Vidro Temperado | Gabinetes",
        e: "🖥️",
        o: 1138.86,
        p: 999.0,
        r: 4,
        c: 354,
        t: "-12%",
        k: "gabinetes case full tower e-atx vidro temperado"
    },
    {
        n: "Mini Tower mATX Mesh | Gabinetes",
        e: "🖥️",
        o: 283.86,
        p: 249.0,
        r: 5,
        c: 491,
        t: "-12%",
        k: "gabinetes case mini tower matx mesh"
    },
    {
        n: "Gabinete Compacto ITX | Gabinetes",
        e: "🖥️",
        o: 568.86,
        p: 499.0,
        r: 4,
        c: 628,
        t: "-12%",
        k: "gabinetes case gabinete compacto itx"
    },
    {
        n: "Fonte 500W 80 Plus Bronze | Fontes",
        e: "🔌",
        o: 318.06,
        p: 279.0,
        r: 4,
        c: 80,
        t: "-12%",
        k: "fontes psu fonte 500w 80 plus bronze"
    },
    {
        n: "Fonte 650W 80 Plus Bronze | Fontes",
        e: "🔌",
        o: 397.86,
        p: 349.0,
        r: 5,
        c: 217,
        t: "-12%",
        k: "fontes psu fonte 650w 80 plus bronze"
    },
    {
        n: "Fonte 750W 80 Plus Gold Modular | Fontes",
        e: "🔌",
        o: 682.86,
        p: 599.0,
        r: 4,
        c: 354,
        t: "-12%",
        k: "fontes psu fonte 750w 80 plus gold modular"
    },
    {
        n: "Fonte 850W 80 Plus Gold ATX 3.0 | Fontes",
        e: "🔌",
        o: 1024.86,
        p: 899.0,
        r: 5,
        c: 491,
        t: "-12%",
        k: "fontes psu fonte 850w 80 plus gold atx 3.0"
    },
    {
        n: "Fonte 1000W 80 Plus Platinum | Fontes",
        e: "🔌",
        o: 1708.86,
        p: 1499.0,
        r: 4,
        c: 628,
        t: "-12%",
        k: "fontes psu fonte 1000w 80 plus platinum"
    },
    {
        n: "Air Cooler Torre 120mm ARGB | Refrigeração",
        e: "❄️",
        o: 204.06,
        p: 179.0,
        r: 4,
        c: 80,
        t: "-12%",
        k: "refrigeração cooling air cooler torre 120mm argb"
    },
    {
        n: "Air Cooler Dual Tower 2 Fans | Refrigeração",
        e: "❄️",
        o: 340.86,
        p: 299.0,
        r: 5,
        c: 217,
        t: "-12%",
        k: "refrigeração cooling air cooler dual tower 2 fans"
    },
    {
        n: "Water Cooler 120mm RGB | Refrigeração",
        e: "❄️",
        o: 283.86,
        p: 249.0,
        r: 4,
        c: 354,
        t: "-12%",
        k: "refrigeração cooling water cooler 120mm rgb"
    },
    {
        n: "Water Cooler 240mm ARGB | Refrigeração",
        e: "❄️",
        o: 454.86,
        p: 399.0,
        r: 5,
        c: 491,
        t: "-12%",
        k: "refrigeração cooling water cooler 240mm argb"
    },
    {
        n: "Water Cooler 360mm ARGB | Refrigeração",
        e: "❄️",
        o: 796.86,
        p: 699.0,
        r: 4,
        c: 628,
        t: "-12%",
        k: "refrigeração cooling water cooler 360mm argb"
    },
    {
        n: "Kit 3 Fans 120mm ARGB | Refrigeração",
        e: "❄️",
        o: 192.66,
        p: 169.0,
        r: 5,
        c: 765,
        t: "-12%",
        k: "refrigeração cooling kit 3 fans 120mm argb"
    },
    {
        n: "Cadeira Gamer Ergonômica Preta | Cadeiras e setup",
        e: "🪑",
        o: 1024.86,
        p: 899.0,
        r: 4,
        c: 80,
        t: "-12%",
        k: "cadeiras e setup chair cadeira gamer ergonômica preta"
    },
    {
        n: "Cadeira Gamer Mesh com Apoio Lombar | Cadeiras e setup",
        e: "🪑",
        o: 1366.86,
        p: 1199.0,
        r: 5,
        c: 217,
        t: "-12%",
        k: "cadeiras e setup chair cadeira gamer mesh com apoio lombar"
    },
    {
        n: "Cadeira Office Ergonômica | Cadeiras e setup",
        e: "🪑",
        o: 910.86,
        p: 799.0,
        r: 4,
        c: 354,
        t: "-12%",
        k: "cadeiras e setup chair cadeira office ergonômica"
    },
    {
        n: "Mesa Gamer 140cm com Suporte | Cadeiras e setup",
        e: "🪑",
        o: 796.86,
        p: 699.0,
        r: 5,
        c: 491,
        t: "-12%",
        k: "cadeiras e setup chair mesa gamer 140cm com suporte"
    },
    {
        n: "Mesa Elétrica com Altura Ajustável | Cadeiras e setup",
        e: "🪑",
        o: 2164.86,
        p: 1899.0,
        r: 4,
        c: 628,
        t: "-12%",
        k: "cadeiras e setup chair mesa elétrica com altura ajustável"
    },
    {
        n: "Notebook Ryzen 5 16GB 512GB SSD | Notebooks e computadores",
        e: "💻",
        o: 3760.86,
        p: 3299.0,
        r: 4,
        c: 80,
        t: "-12%",
        k: "notebooks e computadores notebook notebook ryzen 5 16gb 512gb ssd"
    },
    {
        n: "Notebook Core i5 16GB 512GB SSD | Notebooks e computadores",
        e: "💻",
        o: 4330.86,
        p: 3799.0,
        r: 5,
        c: 217,
        t: "-12%",
        k: "notebooks e computadores notebook notebook core i5 16gb 512gb ssd"
    },
    {
        n: "Notebook Gamer RTX 4050 16GB | Notebooks e computadores",
        e: "💻",
        o: 6838.86,
        p: 5999.0,
        r: 4,
        c: 354,
        t: "-12%",
        k: "notebooks e computadores notebook notebook gamer rtx 4050 16gb"
    },
    {
        n: "Mini PC Ryzen 7 16GB 1TB SSD | Notebooks e computadores",
        e: "💻",
        o: 3190.86,
        p: 2799.0,
        r: 5,
        c: 491,
        t: "-12%",
        k: "notebooks e computadores notebook mini pc ryzen 7 16gb 1tb ssd"
    },
    {
        n: "Cabo DisplayPort 1.4 2m | Cabos e conectividade",
        e: "🔌",
        o: 80.04,
        p: 69.0,
        r: 4,
        c: 95,
        t: "-14%",
        k: "cabos e conectividade cabo displayport 1.4 2m"
    },
    {
        n: "Cabo HDMI 2.1 2m | Cabos e conectividade",
        e: "🔌",
        o: 91.64,
        p: 79.0,
        r: 5,
        c: 208,
        t: "-14%",
        k: "cabos e conectividade cabo hdmi 2.1 2m"
    },
    {
        n: "Adaptador USB Wi-Fi 6 | Cabos e conectividade",
        e: "🔌",
        o: 138.04,
        p: 119.0,
        r: 4,
        c: 321,
        t: "-14%",
        k: "cabos e conectividade adaptador usb wi-fi 6"
    },
    {
        n: "Placa de rede PCIe Gigabit | Cabos e conectividade",
        e: "🔌",
        o: 114.84,
        p: 99.0,
        r: 5,
        c: 434,
        t: "-14%",
        k: "cabos e conectividade placa de rede pcie gigabit"
    },
    {
        n: "Hub USB 3.0 4 portas | Cabos e conectividade",
        e: "🔌",
        o: 91.64,
        p: 79.0,
        r: 4,
        c: 547,
        t: "-14%",
        k: "cabos e conectividade hub usb 3.0 4 portas"
    },
    {
        n: "Microfone de Mesa RGB | Streaming e iluminação",
        e: "🎙️",
        o: 265.64,
        p: 229.0,
        r: 4,
        c: 95,
        t: "-14%",
        k: "streaming e iluminação microfone de mesa rgb"
    },
    {
        n: "Braço articulado para microfone | Streaming e iluminação",
        e: "🎙️",
        o: 172.84,
        p: 149.0,
        r: 5,
        c: 208,
        t: "-14%",
        k: "streaming e iluminação braço articulado para microfone"
    },
    {
        n: "Placa de captura USB 1080p | Streaming e iluminação",
        e: "🎙️",
        o: 346.84,
        p: 299.0,
        r: 4,
        c: 321,
        t: "-14%",
        k: "streaming e iluminação placa de captura usb 1080p"
    },
    {
        n: "Controladora RGB para fans | Streaming e iluminação",
        e: "🎙️",
        o: 138.04,
        p: 119.0,
        r: 5,
        c: 434,
        t: "-14%",
        k: "streaming e iluminação controladora rgb para fans"
    },
    {
        n: "Kit iluminação LED para setup | Streaming e iluminação",
        e: "🎙️",
        o: 114.84,
        p: 99.0,
        r: 4,
        c: 547,
        t: "-14%",
        k: "streaming e iluminação kit iluminação led para setup"
    },
];
const catalog = [...ofertas, ...maisVendidos, ...extras, ...produtosAdicionais];
catalog.forEach((p, i) => { p.id = i + 1; }); // id único por produto
const productImage = p => {
    const n = (p.n + " " + (p.k || "")).toLowerCase();
    if (/placa de video|gpu|rtx|radeon/.test(n))
        return "img/produtos/gpu.webp";
    if (/processador|ryzen|core i[3579]/.test(n))
        return "img/produtos/processador.webp";
    if (/placa.?mae|motherboard/.test(n))
        return "img/produtos/placa-mae.webp";
    if (/memoria|ram/.test(n))
        return "img/produtos/memoria-ram.webp";
    if (/ssd|hd |hdd|armazenamento/.test(n))
        return "img/produtos/ssd.webp";
    if (/monitor|tela|display/.test(n))
        return "img/produtos/monitor.webp";
    if (/teclado/.test(n))
        return "img/produtos/teclado.webp";
    if (/mouse|mousepad/.test(n))
        return "img/produtos/mouse.webp";
    if (/headset|fone|audio/.test(n))
        return "img/produtos/headset.webp";
    if (/braco|suporte articulado/.test(n))
        return "img/produtos/braco-articulado.webp";
    if (/gabinete|case/.test(n))
        return "img/produtos/gabinete.webp";
    if (/cooler|refrigeracao/.test(n))
        return "img/produtos/watercooler.webp";
    if (/cadeira|mesa gamer|mesa eletrica/.test(n))
        return "img/produtos/gabinete.webp";
    if (/fonte|psu/.test(n))
        return "img/produtos/placa-mae.webp";
    if (/notebook|laptop|webcam/.test(n))
        return "img/produtos/monitor.webp";
    return "img/produtos/gpu.webp";
};
catalog.forEach(p => { if (!p.i)
    p.i = productImage(p); });
const novidades = catalog.slice(20);
const byId = id => catalog.find(p => p.id === id);
