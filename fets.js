// Un fet per línia: any | fet | article de la Viquipèdia (opcional)
// Els anys abans de Crist, en negatiu.
const FETS = `
-10000 | Revolució neolítica | Revolució neolítica | historia | mitja
-3500 | Escriptura cuneïforme | Escriptura cuneïforme | historia | facil
-3100 | Unificació d'Egipte | Narmer | historia | dificil
-2600 | Gran Piràmide de Guiza | Gran Piràmide de Guiza | historia | facil
-2500 | Civilització de l'Indus | Civilització de la vall de l'Indus | historia | mitja
-1750 | Codi d'Hammurabi | Codi d'Hammurabi | historia | facil
-1600 | Civilització micènica | Civilització micènica | historia | dificil
-1200 | Crisi de l'edat del bronze | Col·lapse de l'edat del bronze | historia | dificil
-1050 | Alfabet fenici | Alfabet fenici | historia | mitja
-776 | Primers Jocs Olímpics | Jocs Olímpics antics | historia | facil
-753 | Fundació de Roma | Fundació de Roma | historia | facil
-550 | Imperi persa | Imperi aquemènida | historia | mitja
-508 | Democràcia atenesa | Clístenes | historia | dificil
-490 | Batalla de Marató | Batalla de Marató | historia | facil
-480 | Batalla de les Termòpiles | Batalla de les Termòpiles | historia | facil
-480 | Batalla de Salamina | Batalla de Salamina | historia | mitja
-431 | Guerra del Peloponés | Guerra del Peloponés | historia | mitja
-399 | Mort de Sòcrates | Sòcrates | historia | mitja
-336 | Alexandre, rei de Macedònia | Alexandre el Gran | historia | facil
-331 | Batalla de Gaugamela | Batalla de Gaugamela | historia | dificil
-323 | Mort d'Alexandre el Gran | Mort d'Alexandre el Gran | historia | facil
-221 | Unificació de la Xina | Qin Shi Huang | historia | mitja
-218 | Anníbal travessa els Alps | Anníbal | historia | facil
-216 | Batalla de Cannes | Batalla de Cannes | historia | dificil
-202 | Batalla de Zama | Batalla de Zama | historia | mitja
-146 | Destrucció de Cartago | Tercera guerra púnica | historia | mitja
-44 | Assassinat de Juli Cèsar | Assassinat de Juli Cèsar | historia | facil
-31 | Batalla d'Àccium | Batalla d'Àccium | historia | dificil
-27 | Naixement de l'Imperi romà | August | historia | mitja
9 | Batalla del bosc de Teutoburg | Batalla del bosc de Teutoburg | historia | dificil
79 | Erupció del Vesuvi | Pompeia | historia | facil
212 | Ciutadania romana universal | Constitutio Antoniniana | historia | dificil
313 | Edicte de Milà | Edicte de Milà | historia | mitja
330 | Fundació de Constantinoble | Constantinoble | historia | mitja
380 | Cristianisme oficial a Roma | Edicte de Tessalònica | historia | dificil
395 | Divisió de l'Imperi romà | Divisió de l'Imperi romà | historia | mitja
476 | Caiguda de Roma | Caiguda de l'Imperi romà d'Occident | historia | facil
622 | Hègira de Mahoma | Hègira | historia | mitja
632 | Mort de Mahoma | Mahoma | historia | facil
711 | Conquesta musulmana d'Hispània | Conquesta omeia d'Hispània | historia | facil
732 | Batalla de Poitiers | Batalla de Poitiers (732) | historia | mitja
800 | Coronació de Carlemany | Carlemany | historia | facil
843 | Tractat de Verdun | Tractat de Verdun | historia | dificil
929 | Califat de Còrdova | Califat de Còrdova | historia | mitja
1066 | Batalla de Hastings | Batalla de Hastings | historia | facil
1096 | Primera croada | Primera croada | historia | mitja
1215 | Carta Magna | Carta Magna | historia | facil
1258 | Caiguda de Bagdad | Setge de Bagdad (1258) | historia | dificil
1347 | Pesta negra | Pesta negra | historia | facil
1453 | Caiguda de Constantinoble | Caiguda de Constantinoble | historia | facil
1492 | Conquesta de Granada | Guerra de Granada | historia | facil
1492 | Arribada de Colom a Amèrica | Arribada de Cristòfor Colom a Amèrica | historia | facil
1494 | Tractat de Tordesillas | Tractat de Tordesillas | historia | mitja
1517 | Reforma protestant | Reforma protestant | historia | facil
1519 | Conquesta de Mèxic | Conquesta de Mèxic | historia | mitja
1521 | Caiguda de Tenochtitlan | Caiguda de Tenochtitlan | historia | mitja
1522 | Primera volta al món | Expedició de Magalhães-Elcano | historia | facil
1532 | Captura d'Atahualpa | Conquesta del Perú | historia | mitja
1543 | Copèrnic i l'heliocentrisme | De revolutionibus orbium coelestium | historia | dificil
1555 | Pau d'Augsburg | Pau d'Augsburg | historia | dificil
1571 | Batalla de Lepant | Batalla de Lepant | historia | mitja
1588 | Derrota de l'Armada Invencible | Armada Invencible | historia | facil
1598 | Edicte de Nantes | Edicte de Nantes | historia | dificil
1600 | Companyia de les Índies Orientals | Companyia Britànica de les Índies Orientals | historia | dificil
1607 | Fundació de Jamestown | Jamestown | historia | mitja
1618 | Inici de la guerra dels Trenta Anys | Guerra dels Trenta Anys | historia | mitja
1648 | Pau de Westfàlia | Pau de Westfàlia | historia | mitja
1649 | Execució de Carles I | Carles I d'Anglaterra | historia | mitja
1660 | Restauració de la monarquia anglesa | Restauració anglesa | historia | dificil
1687 | Newton publica els Principia | Philosophiæ Naturalis Principia Mathematica | historia | mitja
1688 | Revolució Gloriosa | Revolució Gloriosa | historia | dificil
1701 | Guerra de Successió espanyola | Guerra de Successió espanyola | historia | mitja
1707 | Unió d'Anglaterra i Escòcia | Actes d'Unió de 1707 | historia | dificil
1713 | Tractat d'Utrecht | Tractat d'Utrecht | historia | mitja
1714 | Caiguda de Barcelona | Setge de Barcelona (1713-1714) | historia | facil
1756 | Guerra dels Set Anys | Guerra dels Set Anys | historia | mitja
1763 | Tractat de París | Tractat de París (1763) | historia | dificil
1770 | James Cook arriba a Austràlia | Primer viatge de James Cook | historia | dificil
1773 | Motí del te de Boston | Boston Tea Party | historia | facil
1776 | Independència dels Estats Units | Declaració d'Independència dels Estats Units | historia | facil
1781 | Batalla de Yorktown | Setge de Yorktown | historia | dificil
1787 | Constitució dels Estats Units | Constitució dels Estats Units | historia | mitja
1789 | Revolució Francesa | Revolució Francesa | historia | facil
1789 | Declaració dels Drets de l'Home | Declaració dels Drets de l'Home i del Ciutadà | historia | mitja
1791 | Revolució haitiana | Revolució haitiana | historia | dificil
1792 | Naixement de la República Francesa | Primera República Francesa | historia | mitja
1793 | Execució de Lluís XVI | Lluís XVI de França | historia | facil
1799 | Colp d'estat de Napoleó | Colp d'estat del 18 de brumari | historia | dificil
1804 | Napoleó, emperador | Napoleó I | historia | facil
1804 | Independència d'Haití | Independència d'Haití | historia | mitja
1815 | Batalla de Waterloo | Batalla de Waterloo | historia | facil
1815 | Congrés de Viena | Congrés de Viena | historia | mitja
1821 | Independència de Grècia | Guerra d'independència de Grècia | historia | mitja
1825 | Primer ferrocarril públic de vapor | Ferrocarril de Stockton i Darlington | historia | dificil
1830 | Revolució de Juliol | Revolució de Juliol | historia | dificil
1833 | Abolició de l'esclavitud britànica | Slavery Abolition Act 1833 | historia | mitja
1848 | Revolucions europees | Revolucions de 1848 | historia | facil
1857 | Rebel·lió índia | Rebel·lió índia de 1857 | historia | dificil
1861 | Guerra Civil dels Estats Units | Guerra Civil dels Estats Units | historia | facil
1863 | Proclamació d'Emancipació | Proclamació d'Emancipació | historia | mitja
1865 | Fi de la Guerra Civil americana | Guerra Civil dels Estats Units | historia | facil
1868 | Restauració Meiji | Restauració Meiji | historia | mitja
1871 | Unificació alemanya | Unificació alemanya | historia | mitja
1876 | Patent del telèfon | Alexander Graham Bell | historia | facil
1884 | Conferència de Berlín | Conferència de Berlín | historia | mitja
1885 | Fundació del Congrés Nacional Indi | Congrés Nacional Indi | historia | dificil
1894 | Afer Dreyfus | Afer Dreyfus | historia | dificil
1898 | Guerra hispano-estatunidenca | Guerra hispano-estatunidenca | historia | facil
1905 | Guerra russojaponesa | Guerra russojaponesa | historia | mitja
1908 | Annexió de Bòsnia | Crisi bosniana | historia | dificil
1911 | Revolució Xinhai | Revolució Xinhai | historia | mitja
1912 | Naufragi del Titanic | RMS Titanic | historia | facil
1914 | Assassinat de Francesc Ferran | Assassinat de l'arxiduc Francesc Ferran | historia | facil
1914 | Inici de la Primera Guerra Mundial | Primera Guerra Mundial | historia | facil
1916 | Batalla del Somme | Batalla del Somme | historia | mitja
1917 | Revolució de Febrer a Rússia | Revolució de Febrer | historia | mitja
1917 | Revolució d'Octubre a Rússia | Revolució d'Octubre | historia | mitja
1918 | Fi de la Primera Guerra Mundial | Armistici del 11 de novembre de 1918 | historia | facil
1919 | Tractat de Versalles | Tractat de Versalles | historia | mitja
1922 | Fundació de la Unió Soviètica | Unió Soviètica | historia | facil
1923 | Dictadura de Primo de Rivera | Dictadura de Primo de Rivera | historia | mitja
1929 | Crac del 29 | Crac del 29 | historia | facil
1931 | Proclamació de la Segona República | Segona República Espanyola | historia | facil
1933 | Hitler arriba al poder | Adolf Hitler | historia | facil
1936 | Inici de la Guerra Civil espanyola | Guerra Civil espanyola | historia | facil
1937 | Massacre de Nanquín | Massacre de Nanquín | historia | dificil
1939 | Invasió de Polònia | Invasió alemanya de Polònia | historia | facil
1940 | Ocupació alemanya de París | Batalla de França | historia | mitja
1941 | Operació Barba-roja | Operació Barba-roja | historia | mitja
1941 | Atac a Pearl Harbor | Atac a Pearl Harbor | historia | facil
1944 | Desembarcament de Normandia | Desembarcament de Normandia | historia | facil
1945 | Fi de la guerra a Europa | Dia de la Victòria a Europa | historia | facil
1945 | Bombes atòmiques sobre Japó | Bombardejos atòmics d'Hiroshima i Nagasaki | historia | mitja
1945 | Fundació de l'ONU | Organització de les Nacions Unides | historia | facil
1947 | Independència de l'Índia i el Pakistan | Partició de l'Índia | historia | mitja
1948 | Creació de l'Estat d'Israel | Declaració d'independència d'Israel | historia | mitja
1949 | Fundació de l'OTAN | OTAN | historia | mitja
1949 | Naixement de la Xina comunista | República Popular de la Xina | historia | facil
1950 | Inici de la guerra de Corea | Guerra de Corea | historia | mitja
1955 | Conferència de Bandung | Conferència de Bandung | historia | dificil
1957 | Tractat de Roma | Tractat de Roma (1957) | historia | mitja
1960 | Any d'Àfrica | Any d'Àfrica | historia | dificil
1961 | Construcció del mur de Berlín | Mur de Berlín | historia | facil
1962 | Crisi dels míssils de Cuba | Crisi dels míssils de Cuba | historia | mitja
1963 | Discurs «I Have a Dream» | Marxa sobre Washington per al Treball i la Llibertat | historia | mitja
1969 | Arribada a la Lluna | Apollo 11 | historia | facil
1973 | Colp d'estat a Xile | Colp d'estat a Xile de 1973 | historia | mitja
1975 | Fi de la guerra del Vietnam | Caiguda de Saigon | historia | mitja
1975 | Mort de Franco | Transició espanyola | historia | facil
1979 | Revolució iraniana | Revolució iraniana | historia | mitja
1989 | Caiguda del mur de Berlín | Caiguda del mur de Berlín | historia | facil
1991 | Dissolució de la Unió Soviètica | Dissolució de la Unió Soviètica | historia | facil
1992 | Cimera de la Terra | Cimera de la Terra | historia | dificil
1994 | Mandela, president de Sud-àfrica | Nelson Mandela | historia | mitja
1995 | Creació de l'Organització Mundial del Comerç | Organització Mundial del Comerç | historia | mitja
1997 | Hong Kong torna a la Xina | Transferència de sobirania de Hong Kong | historia | dificil
1998 | Acord de Divendres Sant | Acord de Divendres Sant | historia | dificil
1999 | Naixement de l'euro | Euro | historia | mitja
2001 | Atemptats de l'11 de setembre | Atemptats de l'11 de setembre de 2001 | historia | facil
2002 | Arribada de l'euro físic | Euro | historia | facil
2003 | Invasió de l'Iraq | Invasió de l'Iraq de 2003 | historia | mitja
2004 | Gran ampliació de la Unió Europea | Ampliació de la Unió Europea de 2004 | historia | mitja
2005 | Protocol de Kyoto en vigor | Protocol de Kyoto | historia | dificil
2008 | Crisi financera mundial | Gran Recessió | historia | facil
2010 | Inici de la Primavera Àrab | Primavera Àrab | historia | mitja
2011 | Caiguda de Gaddafi | Guerra civil líbia (2011) | historia | dificil
2011 | Independència del Sudan del Sud | Sudan del Sud | historia | facil
2014 | Annexió russa de Crimea | Annexió de Crimea per Rússia | historia | mitja
2015 | Acord de París sobre el clima | Acord de París | historia | facil
2016 | Referèndum del Brexit | Brexit | historia | facil
2017 | Crisi dels rohingyes | Genocidi rohingya | historia | dificil
2019 | Protestes de Hong Kong | Protestes de Hong Kong de 2019 | historia | mitja
2020 | Pandèmia de COVID-19 | Pandèmia de COVID-19 | historia | facil
2021 | Retorn dels talibans al poder | Ofensiva talibana de 2021 | historia | mitja
2022 | Invasió russa d'Ucraïna | Invasió russa d'Ucraïna | historia | facil
2022 | Annexió russa de territoris ucraïnesos | Annexió del sud i l'est d'Ucraïna per Rússia | historia | dificil
2023 | Terratrèmols de Turquia i Síria | Terratrèmols de Turquia i Síria de 2023 | historia | mitja
2023 | Inici de la guerra Israel-Hamàs | Guerra Israel-Hamàs | historia | facil
2024 | Suècia entra a l'OTAN | Adhesió de Suècia a l'OTAN | historia | mitja
`;
