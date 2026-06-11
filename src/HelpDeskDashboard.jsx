import { useState, useMemo } from "react";
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, AreaChart, Area
} from "recharts";

// ─── Datos: [estado, sector, cat, creador, mes, horas|null] ──────────────────
const T=[["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jun 26",0.2],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Matias Sambrano","Jun 26",19.5],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Jun 26",1.6],["En espera","HELPDESK","SUBE","Matias Sambrano","Jun 26",null],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Jun 26",2.6],["Resuelta","CALIDAD - SEG. VIAL","PC, IMPRESORA o CELULAR","Matias Sambrano","Jun 26",3.1],["Resuelta","ADMINISTRACION","PC, IMPRESORA o CELULAR","Matias Sambrano","Jun 26",1.4],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Emiliano Fuentes","Jun 26",6.0],["Resuelta","SERVICIOS CONTRATADOS","SISTEMA o APLICACION","Matias Sambrano","Jun 26",1.5],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Jun 26",0.3],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Emiliano Fuentes","Jun 26",94.3],["Resuelta","BOLETERIA","Sin categoría","Martin Clerici","Jun 26",0.0],["Resuelta","TRAFICO","SISTEMA o APLICACION","Matias Sambrano","Jun 26",0.5],["Resuelta","CALIDAD - SEG. VIAL","GRABAR DVD","Martin Clerici","Jun 26",2.1],["Resuelta","CALIDAD - SEG. VIAL","PC, IMPRESORA o CELULAR","Matias Sambrano","Jun 26",0.3],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Matias Sambrano","Jun 26",0.8],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Iván Leonel Noé","Jun 26",0.7],["En espera","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jun 26",null],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Matias Sambrano","Jun 26",2.5],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","May 26",87.2],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",2.5],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Emiliano Fuentes","May 26",96.6],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","May 26",96.5],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Martin Clerici","May 26",75.5],["Resuelta","CAPITAL HUMANO","PC, IMPRESORA o CELULAR","Martin Clerici","May 26",17.8],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Matias Sambrano","May 26",1.1],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",1.5],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Emiliano Fuentes","May 26",146.6],["Resuelta","TRAFICO","HARDWARE - OTROS","Martin Clerici","May 26",0.0],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Matias Sambrano","May 26",3.5],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",5.5],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",5.6],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","May 26",40.1],["Resuelta","CAPITAL HUMANO","PC, IMPRESORA o CELULAR","Martin Clerici","May 26",27.5],["Resuelta","CAPITAL HUMANO","PC, IMPRESORA o CELULAR","Martin Clerici","May 26",27.5],["Resuelta","CAPITAL HUMANO","GRABAR DVD","Mayra Díaz","May 26",15.8],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Martin Clerici","May 26",0.0],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",0.1],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",0.1],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",0.1],["Resuelta","OFICINA TÉCNICA","PC, IMPRESORA o CELULAR","Julián Fernández","May 26",293.3],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","May 26",135.9],["Resuelta","CAPITAL HUMANO","HARDWARE - OTROS","Martin Clerici","May 26",94.4],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","May 26",0.0],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","May 26",0.0],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",1.1],["Resuelta","OFICINA TÉCNICA","SUBE","Matias Sambrano","May 26",1.8],["Resuelta","TALLER","SISTEMA o APLICACION","Matias Sambrano","May 26",3.0],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","May 26",0.0],["Resuelta","HELPDESK","SUBE","Martin Clerici","May 26",0.0],["Resuelta","ADMINISTRACION","PC, IMPRESORA o CELULAR","Martin Clerici","May 26",0.0],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Emiliano Fuentes","May 26",96.2],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","May 26",0.0],["Resuelta","LAVADERO","HARDWARE - OTROS","Martin Clerici","May 26",0.0],["Resuelta","TALLER","SISTEMA o APLICACION","Iván Leonel Noé","May 26",168.2],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","May 26",4.7],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","May 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","May 26",25.0],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","May 26",25.1],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","May 26",25.1],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","May 26",19.2],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","May 26",20.1],["Resuelta","SERVICIOS CONTRATADOS","SISTEMA o APLICACION","Martin Clerici","May 26",21.9],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","May 26",0.1],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",0.3],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","May 26",19.0],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","May 26",170.1],["Resuelta","SERVICIOS CONTRATADOS","SISTEMA o APLICACION","Martin Clerici","May 26",2.9],["Resuelta","RECEPCION","SISTEMA o APLICACION","Martin Clerici","May 26",2.9],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Abr 26",16.7],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Abr 26",22.2],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Matias Sambrano","Abr 26",144.3],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Matias Sambrano","Abr 26",0.3],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Matias Sambrano","Abr 26",19.1],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Abr 26",2.2],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Abr 26",0.0],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","Abr 26",1.5],["Resuelta","TALLER","SUBE","Martin Clerici","Abr 26",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Abr 26",120.2],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Abr 26",34.5],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Abr 26",34.5],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Abr 26",33.2],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Abr 26",120.0],["Resuelta","REPUESTOS - COMPRAS","Sin categoría","Martin Clerici","Abr 26",0.0],["Resuelta","LAVADERO","SISTEMA o APLICACION","Matias Sambrano","Abr 26",44.7],["Resuelta","OFICINA TÉCNICA","PC, IMPRESORA o CELULAR","Martin Clerici","Abr 26",1.3],["Resuelta","OFICINA TÉCNICA","PC, IMPRESORA o CELULAR","Martin Clerici","Abr 26",4.9],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","Abr 26",1.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Abr 26",47.6],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Abr 26",0.3],["Resuelta","REPUESTOS - COMPRAS","HARDWARE - OTROS","Matias Sambrano","Abr 26",64.4],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Matias Sambrano","Abr 26",94.4],["Resuelta","REPUESTOS - COMPRAS","PC, IMPRESORA o CELULAR","Matias Sambrano","Abr 26",64.8],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","OFICINA TÉCNICA","PC, IMPRESORA o CELULAR","Martin Clerici","Abr 26",0.7],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Abr 26",null],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Abr 26",1.2],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Matias Sambrano","Abr 26",1.9],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Abr 26",5.0],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Abr 26",317.0],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","Abr 26",1.3],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","Abr 26",1.3],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Abr 26",56.2],["Resuelta","OFICINA TÉCNICA","PC, IMPRESORA o CELULAR","Matias Sambrano","Abr 26",27.4],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Abr 26",29.6],["Resuelta","ADMINISTRACION","Sin categoría","Martin Clerici","Abr 26",8.1],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Abr 26",50.1],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Abr 26",196.0],["Resuelta","TRAFICO","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Abr 26",118.4],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Abr 26",118.4],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","ADMINISTRACION","PC, IMPRESORA o CELULAR","Martin Clerici","Abr 26",118.9],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Julián Fernández","Mar 26",529.7],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Mar 26",0.7],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Mar 26",25.8],["Resuelta","HELPDESK","SUBE","Martin Clerici","Mar 26",17.3],["Resuelta","HELPDESK","SUBE","Martin Clerici","Mar 26",17.3],["Resuelta","SERVICIOS CONTRATADOS","SISTEMA o APLICACION","Matias Sambrano","Mar 26",0.0],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Mar 26",4.9],["Resuelta","HELPDESK","SUBE","Martin Clerici","Mar 26",0.6],["Resuelta","HELPDESK","SUBE","Martin Clerici","Mar 26",0.6],["Resuelta","HELPDESK","SUBE","Martin Clerici","Mar 26",0.6],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Mar 26",34.9],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Mar 26",63.2],["Resuelta","OFICINA TÉCNICA","HARDWARE - OTROS","Matias Sambrano","Mar 26",3.3],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Mar 26",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Mar 26",0.0],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Emiliano Fuentes","Mar 26",1.4],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Mar 26",55.4],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Emiliano Fuentes","Mar 26",21.8],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Mar 26",0.0],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Matias Sambrano","Mar 26",16.3],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","Mar 26",2.2],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Mar 26",0.7],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Mar 26",0.5],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Mónica Guerra","Mar 26",21.4],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Mar 26",0.1],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Mar 26",0.1],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Mar 26",0.1],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Mar 26",0.7],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Mar 26",0.0],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Matias Sambrano","Mar 26",5.8],["Resuelta","SERVICIOS CONTRATADOS","PC, IMPRESORA o CELULAR","Martin Clerici","Mar 26",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Feb 26",1.7],["Resuelta","OFICINA TÉCNICA","PC, IMPRESORA o CELULAR","Iván Leonel Noé","Feb 26",null],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Feb 26",0.0],["Resuelta","CALIDAD - SEG. VIAL","HARDWARE - OTROS","Martin Clerici","Feb 26",71.9],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Feb 26",0.0],["Resuelta","OFICINA TÉCNICA","PC, IMPRESORA o CELULAR","Matias Sambrano","Feb 26",34.6],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Matias Sambrano","Feb 26",6.9],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Feb 26",365.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Matias Sambrano","Feb 26",22.4],["Resuelta","TALLER","HARDWARE - OTROS","Martin Clerici","Feb 26",0.0],["Resuelta","TALLER","HARDWARE - OTROS","Martin Clerici","Feb 26",148.2],["Resuelta","TALLER","HARDWARE - OTROS","Martin Clerici","Feb 26",145.2],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Feb 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Matias Sambrano","Feb 26",3.1],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Feb 26",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Feb 26",3.7],["Resuelta","TALLER","HARDWARE - OTROS","Matias Sambrano","Feb 26",1.9],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Feb 26",119.9],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Matias Sambrano","Feb 26",0.9],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Feb 26",2.6],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Feb 26",0.6],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Matias Sambrano","Feb 26",0.4],["Resuelta","CALIDAD - SEG. VIAL","HARDWARE - OTROS","Matias Sambrano","Feb 26",30.1],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Feb 26",0.5],["Resuelta","TALLER","HARDWARE - OTROS","Matias Sambrano","Feb 26",0.0],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Iván Leonel Noé","Feb 26",0.5],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Julián Fernández","Feb 26",569.8],["Resuelta","TALLER","HARDWARE - OTROS","Matias Sambrano","Feb 26",0.5],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Matias Sambrano","Feb 26",3.9],["Resuelta","SERVICIOS CONTRATADOS","PC, IMPRESORA o CELULAR","Matias Sambrano","Feb 26",3.9],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.0],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.7],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Ene 26",4.2],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Ene 26",1.1],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Ene 26",1.1],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Ene 26",1.5],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Ene 26",1.5],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.1],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.1],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Ene 26",0.1],["Resuelta","TALLER","HARDWARE - OTROS","Martin Clerici","Ene 26",1.1],["Resuelta","TALLER","HARDWARE - OTROS","Martin Clerici","Ene 26",1.1],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ene 26",22.9],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.0],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Ene 26",20.5],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Ene 26",15.3],["Resuelta","CAPITAL HUMANO","HARDWARE - OTROS","Martin Clerici","Ene 26",0.1],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.0],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.5],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Ene 26",0.4],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.2],["Resuelta","CALIDAD - SEG. VIAL","HARDWARE - OTROS","Matias Sambrano","Ene 26",0.9],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Dic 25",192.8],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Dic 25",149.7],["Resuelta","RECEPCION","SISTEMA o APLICACION","Matias Sambrano","Dic 25",2.4],["Resuelta","TALLER","HARDWARE - OTROS","Matias Sambrano","Dic 25",0.9],["Resuelta","LAVADERO","HARDWARE - OTROS","Martin Clerici","Dic 25",0.3],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Dic 25",0.3],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Matias Sambrano","Dic 25",85.7],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","Dic 25",0.1],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Matias Sambrano","Dic 25",0.7],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Matias Sambrano","Dic 25",0.7],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Dic 25",0.2],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Dic 25",0.2],["Resuelta","TRAFICO","PC, IMPRESORA o CELULAR","Martin Clerici","Dic 25",0.0],["Resuelta","AGENCIAS","PC, IMPRESORA o CELULAR","Martin Clerici","Dic 25",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Dic 25",3.6],["Resuelta","TALLER","HARDWARE - OTROS","Matias Sambrano","Dic 25",1.1],["Resuelta","CAPITAL HUMANO","PC, IMPRESORA o CELULAR","Martin Clerici","Dic 25",0.0],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","Dic 25",0.6],["Resuelta","TRAFICO","SISTEMA o APLICACION","Martin Clerici","Dic 25",0.0],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Matias Sambrano","Dic 25",0.5],["Resuelta","REPUESTOS - COMPRAS","HARDWARE - OTROS","Martin Clerici","Dic 25",0.0],["Resuelta","TRAFICO","SISTEMA o APLICACION","Matias Sambrano","Dic 25",2.9],["Resuelta","REPUESTOS - COMPRAS","PC, IMPRESORA o CELULAR","Matias Sambrano","Dic 25",0.4],["Resuelta","ADMINISTRACION","PC, IMPRESORA o CELULAR","Matias Sambrano","Dic 25",0.5],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Dic 25",0.0],["Resuelta","ADMINISTRACION","HARDWARE - OTROS","Martin Clerici","Dic 25",0.0],["Resuelta","ADMINISTRACION","HARDWARE - OTROS","Martin Clerici","Dic 25",0.0],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Dic 25",18.9],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Dic 25",18.9],["Resuelta","SERVICIOS CONTRATADOS","PC, IMPRESORA o CELULAR","Martin Clerici","Dic 25",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Dic 25",25.3],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Dic 25",0.1],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Dic 25",0.6],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Nov 25",113.2],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Nov 25",29.2],["Resuelta","RECEPCION","SISTEMA o APLICACION","Matias Sambrano","Nov 25",0.7],["Resuelta","SEGURIDAD","SISTEMA o APLICACION","Matias Sambrano","Nov 25",0.7],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","Nov 25",0.0],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Nov 25",2.7],["Resuelta","REPUESTOS - COMPRAS","HARDWARE - OTROS","Martin Clerici","Nov 25",1.2],["Resuelta","OFICINA TÉCNICA","HARDWARE - OTROS","Matias Sambrano","Nov 25",0.2],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Nov 25",0.1],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Matias Sambrano","Nov 25",0.3],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Nov 25",0.2],["Resuelta","RECEPCION","SISTEMA o APLICACION","Matias Sambrano","Nov 25",388.9],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","Nov 25",0.4],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Nov 25",0.2],["Resuelta","LAVADERO","SISTEMA o APLICACION","Angel Castarlenas","Nov 25",24.8],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Matias Sambrano","Nov 25",2.7],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Matias Sambrano","Nov 25",0.7],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Nov 25",0.2],["Resuelta","SEGURIDAD","PC, IMPRESORA o CELULAR","Martin Clerici","Nov 25",0.5],["En espera","BOLETERIA","SISTEMA o APLICACION","Matias Sambrano","Nov 25",null],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Nov 25",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Nov 25",29.3],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Nov 25",47.2],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Nov 25",0.0],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Nov 25",0.0],["Resuelta","RECEPCION","SISTEMA o APLICACION","Matias Sambrano","Nov 25",3.4],["Resuelta","SERVICIOS CONTRATADOS","SISTEMA o APLICACION","Matias Sambrano","Nov 25",3.4],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Matias Sambrano","Nov 25",3.4],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Nov 25",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Oct 25",0.0],["Resuelta","LAVADERO","SISTEMA o APLICACION","Martin Clerici","Oct 25",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Oct 25",0.8],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Matias Sambrano","Oct 25",0.3],["Resuelta","REPUESTOS - COMPRAS","PC, IMPRESORA o CELULAR","Matias Sambrano","Oct 25",4.5],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Oct 25",0.1],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Oct 25",0.1],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Oct 25",6.0],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Matias Sambrano","Oct 25",1.3],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Oct 25",372.4],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Oct 25",372.4],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","Oct 25",0.0],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Matias Sambrano","Oct 25",2.4],["Resuelta","SERVICIOS CONTRATADOS","SISTEMA o APLICACION","Matias Sambrano","Oct 25",37.7],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","Sep 25",0.1],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","Sep 25",0.1],["Resuelta","CAPITAL HUMANO","PC, IMPRESORA o CELULAR","Matias Sambrano","Sep 25",0.1],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Sep 25",1.4],["Resuelta","BOLETERIA","HARDWARE - OTROS","Matias Sambrano","Sep 25",0.4],["Resuelta","OFICINA TÉCNICA","PC, IMPRESORA o CELULAR","Matias Sambrano","Sep 25",0.6],["Resuelta","RECEPCION","DESCARGA DE CAMARAS EDILICIAS","Matias Sambrano","Sep 25",20.9],["Resuelta","CAPITAL HUMANO","PC, IMPRESORA o CELULAR","Martin Clerici","Sep 25",15.7],["Resuelta","CAPITAL HUMANO","PC, IMPRESORA o CELULAR","Martin Clerici","Sep 25",15.7],["Resuelta","CALIDAD - SEG. VIAL","PC, IMPRESORA o CELULAR","Martin Clerici","Sep 25",5.3],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Matias Sambrano","Sep 25",0.6],["Resuelta","BOLETERIA","HARDWARE - OTROS","Martin Clerici","Sep 25",0.0],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","Sep 25",0.0],["Resuelta","HELPDESK","DESCARGA DE CAMARAS EDILICIAS","Matias Sambrano","Sep 25",0.2],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Matias Sambrano","Sep 25",525.0],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Sep 25",19.4],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Sep 25",19.5],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Sep 25",0.8],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ago 25",0.5],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ago 25",1.8],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS EDILICIAS","Matias Sambrano","Ago 25",0.2],["Resuelta","TRAFICO","SISTEMA o APLICACION","Martin Clerici","Ago 25",27.2],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","Ago 25",null],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Matias Sambrano","Ago 25",16.7],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Ago 25",20.4],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Ago 25",88.7],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Ago 25",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Ago 25",null],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Ago 25",null],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Matias Sambrano","Ago 25",0.9],["No resuelta","SEGURIDAD","PC, IMPRESORA o CELULAR","Matias Sambrano","Ago 25",null],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Matias Sambrano","Ago 25",0.1],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Ago 25",0.0],["Resuelta","ADMINISTRACION","PC, IMPRESORA o CELULAR","Matias Sambrano","Ago 25",0.2],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Matias Sambrano","Ago 25",0.9],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","Ago 25",0.0],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","Ago 25",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Ago 25",88.7],["Resuelta","REPUESTOS - COMPRAS","HARDWARE - OTROS","Matias Sambrano","Ago 25",88.6],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Ago 25",48.3],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS EDILICIAS","Martin Clerici","Ago 25",0.1],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Ago 25",53.6],["Resuelta","TALLER","SISTEMA o APLICACION","Matias Sambrano","Ago 25",4.6],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Ago 25",507.7],["Resuelta","ADMINISTRACION","PC, IMPRESORA o CELULAR","Matias Sambrano","Ago 25",0.7],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ago 25",2.5],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Jul 25",0.1],["Resuelta","HELPDESK","DESCARGA DE CAMARAS EDILICIAS","Martin Clerici","Jul 25",32.3],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Jul 25",0.1],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Jul 25",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Jul 25",1.7],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Jul 25",0.0],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Matias Sambrano","Jul 25",5.3],["Resuelta","ADMINISTRACION","DESCARGA DE CAMARAS EDILICIAS","Martin Clerici","Jul 25",0.0],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Jul 25",0.3],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Matias Sambrano","Jul 25",2.1],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",2.6],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Jul 25",0.1],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Jul 25",2.7],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Jul 25",0.1],["Resuelta","HELPDESK","DESCARGA DE CAMARAS EDILICIAS","Martin Clerici","Jul 25",2.7],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Jul 25",0.1],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",3.1],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Jul 25",1.6],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",null],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",52.0],["Resuelta","REPUESTOS - COMPRAS","HARDWARE - OTROS","Matias Sambrano","Jul 25",59.6],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Matias Sambrano","Jul 25",52.1],["Resuelta","REPUESTOS - COMPRAS","PC, IMPRESORA o CELULAR","Matias Sambrano","Jul 25",285.3],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",172.1],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Matias Sambrano","Jul 25",91.9],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Matias Sambrano","Jul 25",91.9],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",null],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",0.1],["Resuelta","RECEPCION","PC, IMPRESORA o CELULAR","Matias Sambrano","Jul 25",29.9],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",168.9],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",74.4],["Resuelta","REPUESTOS - COMPRAS","PC, IMPRESORA o CELULAR","Matias Sambrano","Jul 25",0.8],["Resuelta","ADMINISTRACION","DESCARGA DE CAMARAS EDILICIAS","Matias Sambrano","Jul 25",0.1],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Jul 25",0.7],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Jul 25",433.4],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Jul 25",1.8],["Resuelta","REPUESTOS - COMPRAS","PC, IMPRESORA o CELULAR","Matias Sambrano","Jul 25",115.9],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Jul 25",1.9],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Jun 25",null],["No resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jun 25",null],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Jun 25",533.8],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Jun 25",58.8],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Jun 25",3.0],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","Jun 25",0.0],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Matias Sambrano","Jun 25",5.1],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Jun 25",5.1],["Resuelta","TRAFICO","SISTEMA o APLICACION","Matias Sambrano","Jun 25",5.1],["Resuelta","HELPDESK","EQUIPOS SUBE","Matias Sambrano","Jun 25",101.6],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Jun 25",0.0],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Jun 25",482.7],["Resuelta","OFICINA TÉCNICA","DESCARGA DE CAMARAS","Martin Clerici","Jun 25",0.5],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","Jun 25",0.2],["Resuelta","REPUESTOS - COMPRAS","HARDWARE","Martin Clerici","Jun 25",0.2],["No resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Jun 25",null],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Jun 25",163.6],["Resuelta","HELPDESK","HARDWARE","Martin Clerici","Jun 25",1.6],["Resuelta","HELPDESK","EQUIPOS SUBE","Matias Sambrano","Jun 25",2.6],["Resuelta","HELPDESK","EQUIPOS SUBE","Matias Sambrano","Jun 25",0.3],["Resuelta","OFICINA TÉCNICA","HARDWARE","Martin Clerici","Jun 25",0.0],["Resuelta","HELPDESK","HARDWARE","Martin Clerici","Jun 25",0.0],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Jun 25",161.1],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Jun 25",163.8],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","Jun 25",0.0],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","Jun 25",0.0],["Resuelta","RECEPCION","DESCARGA DE CAMARAS","Martin Clerici","May 25",0.9],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","May 25",0.9],["Resuelta","TALLER","DESCARGA DE CAMARAS","Martin Clerici","May 25",0.5],["Resuelta","BOLETERIA","DESCARGA DE CAMARAS","Martin Clerici","May 25",null],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","May 25",0.0],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","May 25",0.1],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","May 25",0.0],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","May 25",0.0],["Resuelta","BOLETERIA","HARDWARE","Martin Clerici","May 25",285.6],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","May 25",22.4],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","May 25",0.0],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","May 25",1.8],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","May 25",1.8],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS","Martin Clerici","May 25",0.4],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","May 25",0.0],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","May 25",1.4],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Matias Sambrano","May 25",28.5],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","May 25",0.0],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","May 25",68.8],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","May 25",96.2],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","May 25",0.0],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","May 25",0.0],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","May 25",0.0],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","May 25",0.1],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Matias Sambrano","May 25",0.8],["Resuelta","CALIDAD - SEG. VIAL","PC, IMPRESORA o CELULAR","Matias Sambrano","May 25",null],["Resuelta","SEGURIDAD","HARDWARE","Matias Sambrano","May 25",355.7],["Resuelta","TRAFICO","PC, IMPRESORA o CELULAR","Matias Sambrano","May 25",1.4],["Resuelta","SEGURIDAD","PC, IMPRESORA o CELULAR","Matias Sambrano","May 25",0.8],["Resuelta","CALIDAD - SEG. VIAL","DESCARGA DE CAMARAS","Martin Clerici","May 25",0.0],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","May 25",4.3],["Resuelta","HELPDESK","DESCARGA DE CAMARAS","Martin Clerici","May 25",20.9],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","May 25",null],["Resuelta","HELPDESK","HARDWARE","Martin Clerici","May 25",0.1],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","May 25",0.1],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","May 25",4.5],["Resuelta","HELPDESK","HARDWARE","Martin Clerici","May 25",0.0],["Resuelta","TALLER","EQUIPOS SUBE","Martin Clerici","May 25",1.9],["Resuelta","TALLER","EQUIPOS SUBE","Matias Sambrano","May 25",1.1],["Resuelta","REPUESTOS - COMPRAS","PC, IMPRESORA o CELULAR","Matias Sambrano","May 25",0.3],["Resuelta","TALLER","EQUIPOS SUBE","Matias Sambrano","May 25",1.5],["Resuelta","RECEPCION","SISTEMA o APLICACION","Matias Sambrano","May 25",1.7],["Resuelta","REPUESTOS - COMPRAS","PC, IMPRESORA o CELULAR","Matias Sambrano","May 25",1.6],["Resuelta","HELPDESK","EQUIPOS SUBE","Matias Sambrano","May 25",0.4],["Resuelta","HELPDESK","EQUIPOS SUBE","Matias Sambrano","Abr 25",111.4],["Resuelta","CAPITAL HUMANO","PC, IMPRESORA o CELULAR","Matias Sambrano","Abr 25",670.5],["Resuelta","CALIDAD - SEG. VIAL","HARDWARE","Matias Sambrano","Abr 25",139.4],["Resuelta","TALLER","HARDWARE","Martin Clerici","Abr 25",0.0],["Resuelta","ADMINISTRACION","HARDWARE","Martin Clerici","Abr 25",0.0],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","Abr 25",0.1],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","Abr 25",0.1],["Resuelta","ADMINISTRACION","PC, IMPRESORA o CELULAR","Matias Sambrano","Abr 25",0.5],["Resuelta","HELPDESK","EQUIPOS SUBE","Matias Sambrano","Abr 25",2.1],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","Abr 25",73.2],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","Abr 25",68.3],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","Abr 25",263.3],["Resuelta","CALIDAD - SEG. VIAL","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",23.9],["Resuelta","RECEPCION","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",19.0],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","Abr 25",0.0],["Resuelta","CALIDAD - SEG. VIAL","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",2.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 25",0.0],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","Abr 25",151.9],["Resuelta","CALIDAD - SEG. VIAL","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",44.7],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Abr 25",1.4],["Resuelta","RECEPCION","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",19.8],["Resuelta","CALIDAD - SEG. VIAL","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",0.6],["Resuelta","REPUESTOS - COMPRAS","PC, IMPRESORA o CELULAR","Matias Sambrano","Abr 25",55.4],["Resuelta","TALLER","EQUIPOS SUBE","Matias Sambrano","Abr 25",0.1],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Abr 25",75.8],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Abr 25",190.6],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",7.4],["Resuelta","CALIDAD - SEG. VIAL","DESCARGA DE CAMARAS","Martin Clerici","Abr 25",7.4],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","Abr 25",88.6],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Abr 25",0.0],["Resuelta","HELPDESK","HARDWARE","Martin Clerici","Abr 25",622.4],["Resuelta","HELPDESK","HARDWARE","Martin Clerici","Abr 25",503.5],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","Abr 25",449.7],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Abr 25",91.2],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Abr 25",0.3],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 25",264.3],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS","Martin Clerici","Abr 25",24.9],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Matias Sambrano","Abr 25",0.1],["Resuelta","HELPDESK","EQUIPOS SUBE","Matias Sambrano","Abr 25",0.7],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Abr 25",222.8],["Resuelta","RECEPCION","SISTEMA o APLICACION","Matias Sambrano","Abr 25",2.4],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Matias Sambrano","Abr 25",2.4],["Resuelta","RECEPCION","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",37.0],["Resuelta","ADMINISTRACION","EQUIPOS SUBE","Matias Sambrano","Abr 25",7.2],["Resuelta","CALIDAD - SEG. VIAL","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",44.1],["Resuelta","CALIDAD - SEG. VIAL","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",53.2],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 25",1.6],["Resuelta","HELPDESK","HARDWARE","Martin Clerici","Abr 25",0.1],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",84.4],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Matias Sambrano","Abr 25",0.5],["Resuelta","CALIDAD - SEG. VIAL","HARDWARE","Matias Sambrano","Abr 25",52.4],["Resuelta","CAPITAL HUMANO","HARDWARE","Martin Clerici","Abr 25",2.7],["Resuelta","TRAFICO","PC, IMPRESORA o CELULAR","Martin Clerici","Abr 25",46.8],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Martin Clerici","Abr 25",5.8],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",61.1],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Abr 25",89.4],["Resuelta","REPUESTOS","PC, IMPRESORA o CELULAR","Martin Clerici","Abr 25",89.4],["Resuelta","HELPDESK","EQUIPOS SUBE","Matias Sambrano","Abr 25",1.7],["Resuelta","RECEPCION","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",93.5],["Resuelta","CALIDAD - SEG. VIAL","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",96.2],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",7.4],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",18.8],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Abr 25",116.2],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Abr 25",0.1],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Abr 25",0.0],["Resuelta","REPUESTOS","PC, IMPRESORA o CELULAR","Martin Clerici","Abr 25",0.9],["Resuelta","HELPDESK","Sin categoría","Matias Sambrano","Abr 25",0.2],["Resuelta","HELPDESK","Sin categoría","Martin Clerici","Abr 25",0.0],["Resuelta","HELPDESK","Sin categoría","Matias Sambrano","Abr 25",0.2],["Resuelta","HELPDESK","Sin categoría","Matias Sambrano","Abr 25",null]];

const MESES=["Abr 25","May 25","Jun 25","Jul 25","Ago 25","Sep 25","Oct 25","Nov 25","Dic 25","Ene 26","Feb 26","Mar 26","Abr 26","May 26","Jun 26"];
const CLR_EST={Resuelta:"#10B981","En espera":"#F59E0B","No resuelta":"#EF4444"};
const CLR_OP={"Martin Clerici":"#3B82F6","Matias Sambrano":"#8B5CF6","Otros":"#EC4899"};
const PALETTE=["#3B82F6","#8B5CF6","#10B981","#F59E0B","#EC4899","#06B6D4","#F97316","#84CC16","#EF4444","#F43F5E"];

const fmtN = v => Math.round(v).toLocaleString("es-AR");
const fmtH = h => h >= 24 ? `${(h/24).toFixed(1)}d` : `${h.toFixed(1)}h`;

const TB = {background:"#0D1520",border:"1px solid rgba(59,130,246,.3)",borderRadius:8,padding:"10px 14px",fontFamily:"'IBM Plex Mono',monospace",fontSize:12};

const TipEst = ({active,payload,label}) => {
  if(!active||!payload?.length) return null;
  return <div style={TB}><div style={{color:"#94A3B8",marginBottom:5,fontSize:11}}>{label}</div>{payload.map((p,i)=><div key={i} style={{color:p.color,marginBottom:2}}>{p.name}: {fmtN(p.value)}</div>)}</div>;
};

const CSS=`
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=IBM+Plex+Mono:wght@400;500;600&family=Outfit:wght@300;400;500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
:root{--bg:#070B14;--sf:#0D1520;--sf2:#131D2E;--brd:rgba(255,255,255,.07);--ba:rgba(59,130,246,.28);--acc:#3B82F6;--pos:#10B981;--neg:#EF4444;--warn:#F59E0B;--txt:#E2E8F0;--mut:#64748B;--dim:#94A3B8;--ff:'Outfit',sans-serif;--fm:'IBM Plex Mono',monospace;--fd:'Cormorant Garamond',serif;}
body{background:var(--bg);color:var(--txt);font-family:var(--ff);}
.dash{min-height:100vh;background:var(--bg);background-image:radial-gradient(ellipse at 10% 10%,rgba(59,130,246,.07),transparent 50%),radial-gradient(ellipse at 90% 85%,rgba(139,92,246,.05),transparent 50%);}
.hdr{display:flex;align-items:center;justify-content:space-between;padding:16px 28px;border-bottom:1px solid var(--brd);flex-wrap:wrap;gap:10px;}
.logo{font-family:var(--fd);font-size:24px;font-weight:700;letter-spacing:1px;}
.logo em{color:var(--acc);font-style:normal;}
.hdr-sub{color:var(--mut);font-size:12px;font-family:var(--fm);}
.tabs{display:flex;padding:0 28px;border-bottom:1px solid var(--brd);}
.tab{padding:12px 20px;cursor:pointer;font-size:13px;font-weight:500;color:var(--mut);border-bottom:2px solid transparent;margin-bottom:-1px;transition:all .2s;}
.tab.on{color:var(--acc);border-bottom-color:var(--acc);}
.tab:hover:not(.on){color:var(--dim);}
.con{padding:20px 28px;}
.fbar{background:var(--sf);border:1px solid var(--brd);border-radius:12px;padding:14px 20px;margin-bottom:20px;display:flex;align-items:center;gap:28px;flex-wrap:wrap;}
.fgroup{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}
.flbl{font-size:10px;font-weight:600;color:var(--mut);letter-spacing:1.2px;text-transform:uppercase;white-space:nowrap;}
.fsep{color:var(--mut);font-size:12px;}
.finfo{font-family:var(--fm);font-size:11px;color:var(--dim);background:var(--sf2);border:1px solid var(--brd);border-radius:4px;padding:2px 9px;white-space:nowrap;}
select{background:var(--sf2);border:1px solid var(--brd);border-radius:6px;color:var(--txt);padding:5px 10px;font-family:var(--ff);font-size:12px;cursor:pointer;outline:none;transition:border-color .2s;}
select:hover,select:focus{border-color:var(--ba);}
.ftbtn{background:var(--sf2);border:1px solid var(--brd);border-radius:6px;color:var(--mut);padding:5px 16px;cursor:pointer;font-size:12px;font-family:var(--ff);transition:all .2s;}
.ftbtn:hover{border-color:var(--ba);color:var(--dim);}
.ftbtn.on-mc{background:rgba(59,130,246,.12);border-color:rgba(59,130,246,.4);color:#93C5FD;}
.ftbtn.on-ms{background:rgba(139,92,246,.12);border-color:rgba(139,92,246,.4);color:#C4B5FD;}
.ftbtn.on-all{background:rgba(16,185,129,.12);border-color:rgba(16,185,129,.4);color:#6EE7B7;}
.fdivider{width:1px;height:28px;background:var(--brd);}
.kr{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-bottom:20px;}
@media(max-width:900px){.kr{grid-template-columns:repeat(2,1fr);}}
.kc{background:var(--sf);border:1px solid var(--brd);border-radius:12px;padding:16px 18px;transition:all .25s;}
.kc.dim{opacity:.35;}
.kc:hover{border-color:var(--ba);}
.ki{font-size:14px;margin-bottom:8px;}
.kl{font-size:10px;font-weight:600;color:var(--mut);letter-spacing:1px;text-transform:uppercase;margin-bottom:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.kv{font-family:var(--fm);font-size:18px;font-weight:600;}
.ks{font-size:11px;font-family:var(--fm);margin-top:3px;opacity:.7;}
.cg{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:18px;}
@media(max-width:820px){.cg{grid-template-columns:1fr;}}
.cf{grid-column:1/-1;}
.cd{background:var(--sf);border:1px solid var(--brd);border-radius:12px;padding:20px;}
.ct{font-family:var(--fd);font-size:17px;font-weight:700;margin-bottom:14px;}
.irow{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:18px;}
.ic{background:var(--sf);border:1px solid var(--brd);border-radius:10px;padding:13px 16px;flex:1;min-width:140px;}
.il{font-size:10px;font-weight:600;color:var(--mut);letter-spacing:1px;text-transform:uppercase;margin-bottom:4px;}
.iv{font-family:var(--fm);font-size:15px;font-weight:600;}
.is{font-size:11px;color:var(--mut);margin-top:2px;}
.tw{background:var(--sf);border:1px solid var(--brd);border-radius:12px;overflow:hidden;}
.ts{overflow-x:auto;}
table{width:100%;border-collapse:collapse;font-size:12.5px;}
th{background:var(--sf2);padding:9px 13px;text-align:left;font-weight:600;font-size:10px;letter-spacing:1.2px;text-transform:uppercase;color:var(--mut);cursor:pointer;user-select:none;white-space:nowrap;}
th:hover{color:var(--dim);}
th.so{color:var(--acc);}
td{padding:8px 13px;border-top:1px solid var(--brd);white-space:nowrap;}
tr:hover td{background:rgba(255,255,255,.025);}
.tn{font-family:var(--fm);text-align:right;}
.est-badge{display:inline-block;border-radius:4px;padding:2px 8px;font-size:11px;font-family:var(--fm);}
`;

export default function HelpDeskDashboard() {
  const [tab, setTab]      = useState("r");
  const [fromIdx, setFrom] = useState(0);
  const [toIdx, setTo]     = useState(MESES.length - 1);
  const [op, setOp]        = useState("all");

  const mSet = useMemo(() => new Set(MESES.slice(fromIdx, toIdx + 1)), [fromIdx, toIdx]);
  const tFilt = useMemo(() => T.filter(r => mSet.has(r[4]) && (op === "all" || r[3] === op)), [mSet, op]);

  // Totales
  const total     = tFilt.length;
  const resueltos = tFilt.filter(r => r[0] === "Resuelta").length;
  const pendiente = tFilt.filter(r => r[0] !== "Resuelta").length;
  const tiempos   = tFilt.filter(r => r[0] === "Resuelta" && r[5] !== null).map(r => r[5]);
  const avgHrs    = tiempos.length ? tiempos.reduce((a,b)=>a+b)/tiempos.length : 0;

  // Por mes
  const mesData = useMemo(() => MESES.slice(fromIdx, toIdx+1).map(m => {
    const rows = tFilt.filter(r => r[4] === m);
    return {mes:m, total:rows.length, Resuelta:rows.filter(r=>r[0]==="Resuelta").length, "En espera":rows.filter(r=>r[0]==="En espera").length, "No resuelta":rows.filter(r=>r[0]==="No resuelta").length};
  }), [tFilt, fromIdx, toIdx]);

  // Por sector
  const secData = useMemo(() => {
    const agg = {};
    tFilt.forEach(r => { agg[r[1]] = (agg[r[1]]||0)+1; });
    return Object.entries(agg).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([s,n])=>({sector:s.slice(0,18),tickets:n}));
  }, [tFilt]);

  // Por categoría
  const catData = useMemo(() => {
    const agg = {};
    tFilt.forEach(r => { const c=r[2]==="Sin categoría"?"Sin cat.":r[2]; agg[c]=(agg[c]||0)+1; });
    return Object.entries(agg).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([c,n])=>({cat:c.slice(0,22),tickets:n}));
  }, [tFilt]);

  // Por operador x mes
  const opMesData = useMemo(() => MESES.slice(fromIdx, toIdx+1).map(m => {
    const rows = T.filter(r => r[4]===m && mSet.has(r[4]));
    return {mes:m, "Martin Clerici":rows.filter(r=>r[3]==="Martin Clerici").length, "Matias Sambrano":rows.filter(r=>r[3]==="Matias Sambrano").length, Otros:rows.filter(r=>r[3]!=="Martin Clerici"&&r[3]!=="Matias Sambrano").length};
  }), [mSet, fromIdx, toIdx]);

  const totalMartin = T.filter(r => mSet.has(r[4]) && r[3]==="Martin Clerici").length;
  const totalMatias = T.filter(r => mSet.has(r[4]) && r[3]==="Matias Sambrano").length;
  const t_martin = T.filter(r=>mSet.has(r[4])&&r[3]==="Martin Clerici"&&r[0]==="Resuelta"&&r[5]!==null).map(r=>r[5]);
  const t_matias = T.filter(r=>mSet.has(r[4])&&r[3]==="Matias Sambrano"&&r[0]==="Resuelta"&&r[5]!==null).map(r=>r[5]);
  const avgM = t_martin.length ? t_martin.reduce((a,b)=>a+b)/t_martin.length : 0;
  const avgS = t_matias.length ? t_matias.reduce((a,b)=>a+b)/t_matias.length : 0;

  const mesMas  = mesData.length ? mesData.reduce((a,b)=>b.total>a.total?b:a) : null;

  // Tabla sector+cat
  const [sortSec, setSortSec] = useState({col:"tickets",dir:"desc"});
  const secTable = useMemo(() => {
    const agg = {};
    tFilt.forEach(r => {
      const k = r[1];
      if(!agg[k]) agg[k] = {sector:k, total:0, resuelta:0, espera:0, no_res:0, horas:[]};
      agg[k].total++;
      if(r[0]==="Resuelta") agg[k].resuelta++;
      else if(r[0]==="En espera") agg[k].espera++;
      else agg[k].no_res++;
      if(r[5]!==null) agg[k].horas.push(r[5]);
    });
    return Object.values(agg).map(s=>({...s, avgH:s.horas.length?s.horas.reduce((a,b)=>a+b)/s.horas.length:0}))
      .sort((a,b)=>sortSec.dir==="desc"?b[sortSec.col]-a[sortSec.col]:a[sortSec.col]-b[sortSec.col]);
  }, [tFilt, sortSec]);

  const axX={stroke:"#64748B",tick:{fontSize:10,fill:"#64748B"}};
  const axXr={stroke:"#64748B",tick:{fontSize:10,fill:"#64748B"},angle:-35,textAnchor:"end",interval:0};
  const axY={stroke:"#64748B",tick:{fontSize:10,fill:"#64748B"},width:44};
  const axYW={stroke:"#64748B",tick:{fontSize:10,fill:"#64748B"},width:130};
  const gr={strokeDasharray:"3 3",stroke:"rgba(255,255,255,.05)"};

  const FilterBar = () => (
    <div className="fbar">
      <div className="fgroup">
        <span className="flbl">Período</span>
        <select value={fromIdx} onChange={e=>{const v=+e.target.value;setFrom(v);if(v>toIdx)setTo(v);}}>
          {MESES.map((m,i)=><option key={i} value={i}>{m}</option>)}
        </select>
        <span className="fsep">→</span>
        <select value={toIdx} onChange={e=>{const v=+e.target.value;setTo(v);if(v<fromIdx)setFrom(v);}}>
          {MESES.map((m,i)=><option key={i} value={i}>{m}</option>)}
        </select>
        <span className="finfo">{toIdx-fromIdx+1} {toIdx-fromIdx===0?"mes":"meses"}</span>
      </div>
      <div className="fdivider"/>
      <div className="fgroup">
        <span className="flbl">Operador</span>
        {[["all","Todos","on-all"],["Martin Clerici","M. Clerici","on-mc"],["Matias Sambrano","M. Sambrano","on-ms"]].map(([v,l,cls])=>(
          <button key={v} className={`ftbtn ${op===v?cls:""}`} onClick={()=>setOp(v)}>{l}</button>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <style>{CSS}</style>
      <div className="dash">
        <div className="hdr">
          <div>
            <div className="logo">ISELIN · <em>HELPDESK</em></div>
            <div className="hdr-sub">Sistema de tickets · Abr 2025 – Jun 2026 · 515 tickets</div>
          </div>
          <div style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:11,color:"#64748B"}}>
            {MESES[fromIdx]} → {MESES[toIdx]} &nbsp;·&nbsp;
            <span style={{color:op==="all"?"#6EE7B7":op==="Martin Clerici"?"#93C5FD":"#C4B5FD"}}>
              {op==="all"?"Todos":op}
            </span>
          </div>
        </div>

        <div className="tabs">
          {[["r","◈ Resumen"],["s","◆ Sectores"],["o","◇ Operadores"]].map(([id,lbl])=>(
            <div key={id} className={`tab ${tab===id?"on":""}`} onClick={()=>setTab(id)}>{lbl}</div>
          ))}
        </div>

        <div className="con">
          <FilterBar/>

          {/* ══ RESUMEN ══════════════════════════════════════════════════════ */}
          {tab==="r"&&<>
            <div className="kr">
              {[
                {l:"Total Tickets",v:fmtN(total),s:`${toIdx-fromIdx+1} mes${toIdx-fromIdx?"es":""}`,ic:"◈",clr:"#3B82F6"},
                {l:"Resueltos",v:fmtN(resueltos),s:total?`${((resueltos/total)*100).toFixed(1)}% del total`:"—",ic:"◆",clr:"#10B981"},
                {l:"Pendientes",v:fmtN(pendiente),s:"En espera + No resuelta",ic:"◇",clr:pendiente>0?"#F59E0B":"#64748B"},
                {l:"Tiempo prom.",v:avgHrs>0?fmtH(avgHrs):"—",s:"resolución",ic:"▣",clr:"#8B5CF6"},
                {l:"Pico mensual",v:mesMas?fmtN(mesMas.total):"—",s:mesMas?.mes||"",ic:"▲",clr:"#EC4899"},
              ].map((k,i)=>(
                <div key={i} className="kc" style={{borderTop:`2px solid ${k.clr}`}}>
                  <div className="ki" style={{color:k.clr}}>{k.ic}</div>
                  <div className="kl">{k.l}</div>
                  <div className="kv" style={{color:k.clr}}>{k.v}</div>
                  <div className="ks" style={{color:k.clr}}>{k.s}</div>
                </div>
              ))}
            </div>

            <div className="irow">
              {mesMas&&<div className="ic"><div className="il">Mes más activo</div><div className="iv" style={{color:"#3B82F6"}}>{mesMas.mes}</div><div className="is">{fmtN(mesMas.total)} tickets</div></div>}
              <div className="ic"><div className="il">Tasa resolución</div><div className="iv" style={{color:"#10B981"}}>{total?`${((resueltos/total)*100).toFixed(1)}%`:"—"}</div><div className="is">{fmtN(resueltos)} de {fmtN(total)}</div></div>
              <div className="ic"><div className="il">Tiempo mediano</div><div className="iv" style={{color:"#8B5CF6"}}>{tiempos.length?fmtH([...tiempos].sort((a,b)=>a-b)[Math.floor(tiempos.length/2)]):"—"}</div><div className="is">percentil 50</div></div>
              <div className="ic"><div className="il">Promedio/mes</div><div className="iv" style={{color:"#F59E0B"}}>{mesData.length?fmtN(total/mesData.length):"—"}</div><div className="is">tickets por mes</div></div>
            </div>

            <div className="cg">
              <div className="cd cf">
                <div className="ct">Tickets por mes — por estado</div>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={mesData} margin={{top:5,right:16,left:8,bottom:40}}>
                    <CartesianGrid {...gr}/><XAxis dataKey="mes" {...axX} {...axXr}/><YAxis {...axY}/>
                    <Tooltip content={<TipEst/>}/>
                    <Legend wrapperStyle={{fontSize:12,color:"#94A3B8",paddingTop:4}}/>
                    <Bar dataKey="Resuelta" stackId="a" fill="#10B981" fillOpacity={0.85} radius={[0,0,0,0]}/>
                    <Bar dataKey="En espera" stackId="a" fill="#F59E0B" fillOpacity={0.85} radius={[0,0,0,0]}/>
                    <Bar dataKey="No resuelta" stackId="a" fill="#EF4444" fillOpacity={0.85} radius={[3,3,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="cd">
                <div className="ct">Top sectores</div>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={secData.slice(0,7)} layout="vertical" margin={{top:5,right:30,left:8,bottom:5}}>
                    <CartesianGrid {...gr}/><XAxis type="number" {...axX}/><YAxis type="category" dataKey="sector" width={130} tick={{fontSize:10,fill:"#94A3B8"}} stroke="#64748B"/>
                    <Tooltip contentStyle={TB} labelStyle={{color:"#94A3B8"}} formatter={v=>[fmtN(v),"Tickets"]}/>
                    <Bar dataKey="tickets" radius={[0,4,4,0]}>{secData.slice(0,7).map((_,i)=><Cell key={i} fill={PALETTE[i%PALETTE.length]} fillOpacity={0.82}/>)}</Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="cd">
                <div className="ct">Categorías</div>
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie data={catData} dataKey="tickets" nameKey="cat" cx="50%" cy="50%" outerRadius={88} innerRadius={36}
                      label={({cat,percent})=>`${cat.slice(0,12)} ${(percent*100).toFixed(0)}%`} fontSize={9}>
                      {catData.map((_,i)=><Cell key={i} fill={PALETTE[i%PALETTE.length]}/>)}
                    </Pie>
                    <Tooltip contentStyle={TB} labelStyle={{color:"#94A3B8"}}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>}

          {/* ══ SECTORES ═════════════════════════════════════════════════════ */}
          {tab==="s"&&<>
            <div className="cg">
              <div className="cd cf">
                <div className="ct">Tickets por sector</div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={secData} layout="vertical" margin={{top:5,right:30,left:8,bottom:5}}>
                    <CartesianGrid {...gr}/><XAxis type="number" {...axX}/><YAxis type="category" dataKey="sector" width={140} tick={{fontSize:10,fill:"#94A3B8"}} stroke="#64748B"/>
                    <Tooltip contentStyle={TB} labelStyle={{color:"#94A3B8"}} formatter={v=>[fmtN(v),"Tickets"]}/>
                    <Bar dataKey="tickets" radius={[0,4,4,0]}>{secData.map((_,i)=><Cell key={i} fill={PALETTE[i%PALETTE.length]} fillOpacity={0.85}/>)}</Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="cd">
                <div className="ct">Distribución de categorías</div>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={catData} layout="vertical" margin={{top:5,right:30,left:8,bottom:5}}>
                    <CartesianGrid {...gr}/><XAxis type="number" {...axX}/><YAxis type="category" dataKey="cat" width={170} tick={{fontSize:10,fill:"#94A3B8"}} stroke="#64748B"/>
                    <Tooltip contentStyle={TB} labelStyle={{color:"#94A3B8"}} formatter={v=>[fmtN(v),"Tickets"]}/>
                    <Bar dataKey="tickets" fill="#8B5CF6" fillOpacity={0.82} radius={[0,4,4,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="cd cf">
                <div className="ct">Detalle por sector</div>
                <div className="ts">
                  <table>
                    <thead><tr>
                      {[["sector","Sector"],["total","Total"],["resuelta","Resueltos"],["espera","En espera"],["no_res","No resuelta"],["avgH","Tpo. prom."]].map(([col,lbl])=>(
                        <th key={col} className={sortSec.col===col?"so":""} onClick={()=>setSortSec(s=>({col,dir:s.col===col&&s.dir==="desc"?"asc":"desc"}))}>
                          {lbl}{sortSec.col===col?(sortSec.dir==="desc"?" ↓":" ↑"):""}
                        </th>
                      ))}
                    </tr></thead>
                    <tbody>
                      {secTable.map((s,i)=>(
                        <tr key={i}>
                          <td>{s.sector}</td>
                          <td className="tn" style={{color:"#93C5FD"}}>{fmtN(s.total)}</td>
                          <td className="tn" style={{color:"#6EE7B7"}}>{fmtN(s.resuelta)}</td>
                          <td className="tn" style={{color:s.espera>0?"#FCD34D":"#64748B"}}>{fmtN(s.espera)}</td>
                          <td className="tn" style={{color:s.no_res>0?"#FCA5A5":"#64748B"}}>{fmtN(s.no_res)}</td>
                          <td className="tn" style={{color:"#C4B5FD"}}>{s.avgH>0?fmtH(s.avgH):"—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </>}

          {/* ══ OPERADORES ═══════════════════════════════════════════════════ */}
          {tab==="o"&&<>
            <div className="kr" style={{gridTemplateColumns:"repeat(4,1fr)"}}>
              {[
                {l:"Martin Clerici",v:fmtN(totalMartin),s:`${(totalMartin/(totalMartin+totalMatias+0.001)*100).toFixed(1)}% del total`,ic:"◈",clr:"#3B82F6"},
                {l:"Matias Sambrano",v:fmtN(totalMatias),s:`${(totalMatias/(totalMartin+totalMatias+0.001)*100).toFixed(1)}% del total`,ic:"◆",clr:"#8B5CF6"},
                {l:"Tpo. prom. M. Clerici",v:avgM>0?fmtH(avgM):"—",s:"resolución",ic:"◇",clr:"#60A5FA"},
                {l:"Tpo. prom. M. Sambrano",v:avgS>0?fmtH(avgS):"—",s:"resolución",ic:"◇",clr:"#A78BFA"},
              ].map((k,i)=>(
                <div key={i} className="kc" style={{borderTop:`2px solid ${k.clr}`}}>
                  <div className="ki" style={{color:k.clr}}>{k.ic}</div>
                  <div className="kl">{k.l}</div>
                  <div className="kv" style={{color:k.clr}}>{k.v}</div>
                  <div className="ks" style={{color:k.clr}}>{k.s}</div>
                </div>
              ))}
            </div>
            <div className="cg">
              <div className="cd cf">
                <div className="ct">Tickets por operador — mensual</div>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={opMesData} margin={{top:5,right:16,left:8,bottom:40}}>
                    <CartesianGrid {...gr}/><XAxis dataKey="mes" {...axX} {...axXr}/><YAxis {...axY}/>
                    <Tooltip content={<TipEst/>}/>
                    <Legend wrapperStyle={{fontSize:12,color:"#94A3B8",paddingTop:4}}/>
                    <Bar dataKey="Martin Clerici" stackId="a" fill="#3B82F6" fillOpacity={0.85} radius={[0,0,0,0]}/>
                    <Bar dataKey="Matias Sambrano" stackId="a" fill="#8B5CF6" fillOpacity={0.85} radius={[0,0,0,0]}/>
                    <Bar dataKey="Otros" stackId="a" fill="#EC4899" fillOpacity={0.85} radius={[3,3,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="cd">
                <div className="ct">Distribución total</div>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={[{name:"Martin Clerici",value:totalMartin},{name:"Matias Sambrano",value:totalMatias},{name:"Otros",value:T.filter(r=>mSet.has(r[4])&&r[3]!=="Martin Clerici"&&r[3]!=="Matias Sambrano").length}]}
                      dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={82} innerRadius={36}
                      label={({name,percent})=>`${name.split(" ")[0]} ${(percent*100).toFixed(0)}%`} fontSize={10}>
                      {["Martin Clerici","Matias Sambrano","Otros"].map((_,i)=><Cell key={i} fill={[CLR_OP["Martin Clerici"],CLR_OP["Matias Sambrano"],CLR_OP["Otros"]][i]}/>)}
                    </Pie>
                    <Tooltip contentStyle={TB}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="cd">
                <div className="ct">Sectores por operador</div>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={secData.slice(0,7)} layout="vertical" margin={{top:5,right:16,left:8,bottom:5}}>
                    <CartesianGrid {...gr}/><XAxis type="number" {...axX}/><YAxis type="category" dataKey="sector" width={130} tick={{fontSize:10,fill:"#94A3B8"}} stroke="#64748B"/>
                    <Tooltip contentStyle={TB} labelStyle={{color:"#94A3B8"}} formatter={v=>[fmtN(v),"Tickets"]}/>
                    <Bar dataKey="tickets" fill="#3B82F6" fillOpacity={0.8} radius={[0,4,4,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>}
        </div>
      </div>
    </>
  );
}
