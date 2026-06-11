import { useState, useMemo } from "react";
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, ComposedChart, Line
} from "recharts";


// ─── Datos ────────────────────────────────────────────────────────────────────
// T: [estado, sector, cat, creador, mes, horas]
const T=[["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jun 26",0.2],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Matias Sambrano","Jun 26",19.5],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Jun 26",1.6],["En espera","HELPDESK","SUBE","Matias Sambrano","Jun 26",null],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Jun 26",2.6],["Resuelta","CALIDAD - SEG. VIAL","PC, IMPRESORA o CELULAR","Matias Sambrano","Jun 26",3.1],["Resuelta","ADMINISTRACION","PC, IMPRESORA o CELULAR","Matias Sambrano","Jun 26",1.4],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Emiliano Fuentes","Jun 26",6.0],["Resuelta","SERVICIOS CONTRATADOS","SISTEMA o APLICACION","Matias Sambrano","Jun 26",1.5],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Jun 26",0.3],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Emiliano Fuentes","Jun 26",94.3],["Resuelta","BOLETERIA","Sin cat.","Martin Clerici","Jun 26",0.0],["Resuelta","TRAFICO","SISTEMA o APLICACION","Matias Sambrano","Jun 26",0.5],["Resuelta","CALIDAD - SEG. VIAL","GRABAR DVD","Martin Clerici","Jun 26",2.1],["Resuelta","CALIDAD - SEG. VIAL","PC, IMPRESORA o CELULAR","Matias Sambrano","Jun 26",0.3],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Matias Sambrano","Jun 26",0.8],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Iván Leonel Noé","Jun 26",0.7],["En espera","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jun 26",null],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Matias Sambrano","Jun 26",2.5],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","May 26",87.2],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",2.5],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Emiliano Fuentes","May 26",96.6],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","May 26",96.5],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Martin Clerici","May 26",75.5],["Resuelta","CAPITAL HUMANO","PC, IMPRESORA o CELULAR","Martin Clerici","May 26",17.8],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Matias Sambrano","May 26",1.1],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",1.5],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Emiliano Fuentes","May 26",146.6],["Resuelta","TRAFICO","HARDWARE - OTROS","Martin Clerici","May 26",0.0],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Matias Sambrano","May 26",3.5],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",5.5],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",5.6],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","May 26",40.1],["Resuelta","CAPITAL HUMANO","PC, IMPRESORA o CELULAR","Martin Clerici","May 26",27.5],["Resuelta","CAPITAL HUMANO","PC, IMPRESORA o CELULAR","Martin Clerici","May 26",27.5],["Resuelta","CAPITAL HUMANO","GRABAR DVD","Mayra Díaz","May 26",15.8],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Martin Clerici","May 26",0.0],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",0.1],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",0.1],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",0.1],["Resuelta","OFICINA TÉCNICA","PC, IMPRESORA o CELULAR","Julián Fernández","May 26",293.3],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","May 26",135.9],["Resuelta","CAPITAL HUMANO","HARDWARE - OTROS","Martin Clerici","May 26",94.4],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","May 26",0.0],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","May 26",0.0],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",1.1],["Resuelta","OFICINA TÉCNICA","SUBE","Matias Sambrano","May 26",1.8],["Resuelta","TALLER","SISTEMA o APLICACION","Matias Sambrano","May 26",3.0],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","May 26",0.0],["Resuelta","HELPDESK","SUBE","Martin Clerici","May 26",0.0],["Resuelta","ADMINISTRACION","PC, IMPRESORA o CELULAR","Martin Clerici","May 26",0.0],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Emiliano Fuentes","May 26",96.2],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","May 26",0.0],["Resuelta","LAVADERO","HARDWARE - OTROS","Martin Clerici","May 26",0.0],["Resuelta","TALLER","SISTEMA o APLICACION","Iván Leonel Noé","May 26",168.2],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","May 26",4.7],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","May 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","May 26",25.0],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","May 26",25.1],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","May 26",25.1],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","May 26",19.2],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","May 26",20.1],["Resuelta","SERVICIOS CONTRATADOS","SISTEMA o APLICACION","Martin Clerici","May 26",21.9],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","May 26",0.1],["Resuelta","HELPDESK","SUBE","Matias Sambrano","May 26",0.3],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","May 26",19.0],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","May 26",170.1],["Resuelta","SERVICIOS CONTRATADOS","SISTEMA o APLICACION","Martin Clerici","May 26",2.9],["Resuelta","RECEPCION","SISTEMA o APLICACION","Martin Clerici","May 26",2.9],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Abr 26",16.7],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Abr 26",22.2],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Matias Sambrano","Abr 26",144.3],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Matias Sambrano","Abr 26",0.3],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Matias Sambrano","Abr 26",19.1],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Abr 26",2.2],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Abr 26",0.0],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","Abr 26",1.5],["Resuelta","TALLER","SUBE","Martin Clerici","Abr 26",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Abr 26",120.2],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Abr 26",34.5],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Abr 26",34.5],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Abr 26",33.2],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Abr 26",120.0],["Resuelta","REPUESTOS - COMPRAS","Sin cat.","Martin Clerici","Abr 26",0.0],["Resuelta","LAVADERO","SISTEMA o APLICACION","Matias Sambrano","Abr 26",44.7],["Resuelta","OFICINA TÉCNICA","PC, IMPRESORA o CELULAR","Martin Clerici","Abr 26",1.3],["Resuelta","OFICINA TÉCNICA","PC, IMPRESORA o CELULAR","Martin Clerici","Abr 26",4.9],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","Abr 26",1.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Abr 26",47.6],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Abr 26",0.3],["Resuelta","REPUESTOS - COMPRAS","HARDWARE - OTROS","Matias Sambrano","Abr 26",64.4],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Matias Sambrano","Abr 26",94.4],["Resuelta","REPUESTOS - COMPRAS","PC, IMPRESORA o CELULAR","Matias Sambrano","Abr 26",64.8],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","OFICINA TÉCNICA","PC, IMPRESORA o CELULAR","Martin Clerici","Abr 26",0.7],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Abr 26",null],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Abr 26",1.2],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Matias Sambrano","Abr 26",1.9],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Abr 26",5.0],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Abr 26",317.0],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","Abr 26",1.3],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","Abr 26",1.3],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Abr 26",56.2],["Resuelta","OFICINA TÉCNICA","PC, IMPRESORA o CELULAR","Matias Sambrano","Abr 26",27.4],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Abr 26",29.6],["Resuelta","ADMINISTRACION","Sin cat.","Martin Clerici","Abr 26",8.1],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Abr 26",50.1],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Abr 26",196.0],["Resuelta","TRAFICO","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Abr 26",118.4],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Abr 26",118.4],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 26",0.0],["Resuelta","ADMINISTRACION","PC, IMPRESORA o CELULAR","Martin Clerici","Abr 26",118.9],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Julián Fernández","Mar 26",529.7],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Mar 26",0.7],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Mar 26",25.8],["Resuelta","HELPDESK","SUBE","Martin Clerici","Mar 26",17.3],["Resuelta","HELPDESK","SUBE","Martin Clerici","Mar 26",17.3],["Resuelta","SERVICIOS CONTRATADOS","SISTEMA o APLICACION","Matias Sambrano","Mar 26",0.0],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Mar 26",4.9],["Resuelta","HELPDESK","SUBE","Martin Clerici","Mar 26",0.6],["Resuelta","HELPDESK","SUBE","Martin Clerici","Mar 26",0.6],["Resuelta","HELPDESK","SUBE","Martin Clerici","Mar 26",0.6],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Mar 26",34.9],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Mar 26",63.2],["Resuelta","OFICINA TÉCNICA","HARDWARE - OTROS","Matias Sambrano","Mar 26",3.3],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Mar 26",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Mar 26",0.0],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Emiliano Fuentes","Mar 26",1.4],["Resuelta","HELPDESK","SUBE","Matias Sambrano","Mar 26",55.4],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Emiliano Fuentes","Mar 26",21.8],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Mar 26",0.0],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Matias Sambrano","Mar 26",16.3],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","Mar 26",2.2],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Mar 26",0.7],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Mar 26",0.5],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Mónica Guerra","Mar 26",21.4],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Mar 26",0.1],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Mar 26",0.1],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Mar 26",0.1],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Mar 26",0.7],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Mar 26",0.0],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Matias Sambrano","Mar 26",5.8],["Resuelta","SERVICIOS CONTRATADOS","PC, IMPRESORA o CELULAR","Martin Clerici","Mar 26",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Feb 26",1.7],["Resuelta","OFICINA TÉCNICA","PC, IMPRESORA o CELULAR","Iván Leonel Noé","Feb 26",null],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Feb 26",0.0],["Resuelta","CALIDAD - SEG. VIAL","HARDWARE - OTROS","Martin Clerici","Feb 26",71.9],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Feb 26",0.0],["Resuelta","OFICINA TÉCNICA","PC, IMPRESORA o CELULAR","Matias Sambrano","Feb 26",34.6],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Matias Sambrano","Feb 26",6.9],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Feb 26",365.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Matias Sambrano","Feb 26",22.4],["Resuelta","TALLER","HARDWARE - OTROS","Martin Clerici","Feb 26",0.0],["Resuelta","TALLER","HARDWARE - OTROS","Martin Clerici","Feb 26",148.2],["Resuelta","TALLER","HARDWARE - OTROS","Martin Clerici","Feb 26",145.2],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Feb 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Matias Sambrano","Feb 26",3.1],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Feb 26",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Feb 26",3.7],["Resuelta","TALLER","HARDWARE - OTROS","Matias Sambrano","Feb 26",1.9],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Feb 26",119.9],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Matias Sambrano","Feb 26",0.9],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Feb 26",2.6],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Feb 26",0.6],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Matias Sambrano","Feb 26",0.4],["Resuelta","CALIDAD - SEG. VIAL","HARDWARE - OTROS","Matias Sambrano","Feb 26",30.1],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Feb 26",0.5],["Resuelta","TALLER","HARDWARE - OTROS","Matias Sambrano","Feb 26",0.0],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Iván Leonel Noé","Feb 26",0.5],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Julián Fernández","Feb 26",569.8],["Resuelta","TALLER","HARDWARE - OTROS","Matias Sambrano","Feb 26",0.5],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Matias Sambrano","Feb 26",3.9],["Resuelta","SERVICIOS CONTRATADOS","PC, IMPRESORA o CELULAR","Matias Sambrano","Feb 26",3.9],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.0],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.7],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Ene 26",4.2],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Ene 26",1.1],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Ene 26",1.1],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Ene 26",1.5],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Ene 26",1.5],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.1],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.1],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Ene 26",0.1],["Resuelta","TALLER","HARDWARE - OTROS","Martin Clerici","Ene 26",1.1],["Resuelta","TALLER","HARDWARE - OTROS","Martin Clerici","Ene 26",1.1],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ene 26",22.9],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.0],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Ene 26",20.5],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Ene 26",15.3],["Resuelta","CAPITAL HUMANO","HARDWARE - OTROS","Martin Clerici","Ene 26",0.1],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.0],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.5],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Ene 26",0.4],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Ene 26",0.2],["Resuelta","CALIDAD - SEG. VIAL","HARDWARE - OTROS","Matias Sambrano","Ene 26",0.9],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Dic 25",192.8],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Dic 25",149.7],["Resuelta","RECEPCION","SISTEMA o APLICACION","Matias Sambrano","Dic 25",2.4],["Resuelta","TALLER","HARDWARE - OTROS","Matias Sambrano","Dic 25",0.9],["Resuelta","LAVADERO","HARDWARE - OTROS","Martin Clerici","Dic 25",0.3],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Dic 25",0.3],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Matias Sambrano","Dic 25",85.7],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","Dic 25",0.1],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Matias Sambrano","Dic 25",0.7],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Matias Sambrano","Dic 25",0.7],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Dic 25",0.2],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Dic 25",0.2],["Resuelta","TRAFICO","PC, IMPRESORA o CELULAR","Martin Clerici","Dic 25",0.0],["Resuelta","AGENCIAS","PC, IMPRESORA o CELULAR","Martin Clerici","Dic 25",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Dic 25",3.6],["Resuelta","TALLER","HARDWARE - OTROS","Matias Sambrano","Dic 25",1.1],["Resuelta","CAPITAL HUMANO","PC, IMPRESORA o CELULAR","Martin Clerici","Dic 25",0.0],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","Dic 25",0.6],["Resuelta","TRAFICO","SISTEMA o APLICACION","Martin Clerici","Dic 25",0.0],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Matias Sambrano","Dic 25",0.5],["Resuelta","REPUESTOS - COMPRAS","HARDWARE - OTROS","Martin Clerici","Dic 25",0.0],["Resuelta","TRAFICO","SISTEMA o APLICACION","Matias Sambrano","Dic 25",2.9],["Resuelta","REPUESTOS - COMPRAS","PC, IMPRESORA o CELULAR","Matias Sambrano","Dic 25",0.4],["Resuelta","ADMINISTRACION","PC, IMPRESORA o CELULAR","Matias Sambrano","Dic 25",0.5],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Dic 25",0.0],["Resuelta","ADMINISTRACION","HARDWARE - OTROS","Martin Clerici","Dic 25",0.0],["Resuelta","ADMINISTRACION","HARDWARE - OTROS","Martin Clerici","Dic 25",0.0],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Dic 25",18.9],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Dic 25",18.9],["Resuelta","SERVICIOS CONTRATADOS","PC, IMPRESORA o CELULAR","Martin Clerici","Dic 25",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Dic 25",25.3],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Dic 25",0.1],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Dic 25",0.6],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Nov 25",113.2],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Nov 25",29.2],["Resuelta","RECEPCION","SISTEMA o APLICACION","Matias Sambrano","Nov 25",0.7],["Resuelta","SEGURIDAD","SISTEMA o APLICACION","Matias Sambrano","Nov 25",0.7],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","Nov 25",0.0],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Nov 25",2.7],["Resuelta","REPUESTOS - COMPRAS","HARDWARE - OTROS","Martin Clerici","Nov 25",1.2],["Resuelta","OFICINA TÉCNICA","HARDWARE - OTROS","Matias Sambrano","Nov 25",0.2],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Nov 25",0.1],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Matias Sambrano","Nov 25",0.3],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Nov 25",0.2],["Resuelta","RECEPCION","SISTEMA o APLICACION","Matias Sambrano","Nov 25",388.9],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","Nov 25",0.4],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Nov 25",0.2],["Resuelta","LAVADERO","SISTEMA o APLICACION","Angel Castarlenas","Nov 25",24.8],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Matias Sambrano","Nov 25",2.7],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Matias Sambrano","Nov 25",0.7],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Nov 25",0.2],["Resuelta","SEGURIDAD","PC, IMPRESORA o CELULAR","Martin Clerici","Nov 25",0.5],["En espera","BOLETERIA","SISTEMA o APLICACION","Matias Sambrano","Nov 25",null],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Nov 25",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Nov 25",29.3],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Nov 25",47.2],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Nov 25",0.0],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Nov 25",0.0],["Resuelta","RECEPCION","SISTEMA o APLICACION","Matias Sambrano","Nov 25",3.4],["Resuelta","SERVICIOS CONTRATADOS","SISTEMA o APLICACION","Matias Sambrano","Nov 25",3.4],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Matias Sambrano","Nov 25",3.4],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Nov 25",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Oct 25",0.0],["Resuelta","LAVADERO","SISTEMA o APLICACION","Martin Clerici","Oct 25",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Oct 25",0.8],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Matias Sambrano","Oct 25",0.3],["Resuelta","REPUESTOS - COMPRAS","PC, IMPRESORA o CELULAR","Matias Sambrano","Oct 25",4.5],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Oct 25",0.1],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Oct 25",0.1],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Oct 25",6.0],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Matias Sambrano","Oct 25",1.3],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Oct 25",372.4],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Oct 25",372.4],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","Oct 25",0.0],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Matias Sambrano","Oct 25",2.4],["Resuelta","SERVICIOS CONTRATADOS","SISTEMA o APLICACION","Matias Sambrano","Oct 25",37.7],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","Sep 25",0.1],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","Sep 25",0.1],["Resuelta","CAPITAL HUMANO","PC, IMPRESORA o CELULAR","Matias Sambrano","Sep 25",0.1],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Sep 25",1.4],["Resuelta","BOLETERIA","HARDWARE - OTROS","Matias Sambrano","Sep 25",0.4],["Resuelta","OFICINA TÉCNICA","PC, IMPRESORA o CELULAR","Matias Sambrano","Sep 25",0.6],["Resuelta","RECEPCION","DESCARGA DE CAMARAS EDILICIAS","Matias Sambrano","Sep 25",20.9],["Resuelta","CAPITAL HUMANO","PC, IMPRESORA o CELULAR","Martin Clerici","Sep 25",15.7],["Resuelta","CAPITAL HUMANO","PC, IMPRESORA o CELULAR","Martin Clerici","Sep 25",15.7],["Resuelta","CALIDAD - SEG. VIAL","PC, IMPRESORA o CELULAR","Martin Clerici","Sep 25",5.3],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Matias Sambrano","Sep 25",0.6],["Resuelta","BOLETERIA","HARDWARE - OTROS","Martin Clerici","Sep 25",0.0],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","Sep 25",0.0],["Resuelta","HELPDESK","DESCARGA DE CAMARAS EDILICIAS","Matias Sambrano","Sep 25",0.2],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Matias Sambrano","Sep 25",525.0],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Sep 25",19.4],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Sep 25",19.5],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Sep 25",0.8],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ago 25",0.5],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ago 25",1.8],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS EDILICIAS","Matias Sambrano","Ago 25",0.2],["Resuelta","TRAFICO","SISTEMA o APLICACION","Martin Clerici","Ago 25",27.2],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","Ago 25",null],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Matias Sambrano","Ago 25",16.7],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Ago 25",20.4],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Ago 25",88.7],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Ago 25",0.0],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Ago 25",null],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Ago 25",null],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Matias Sambrano","Ago 25",0.9],["No resuelta","SEGURIDAD","PC, IMPRESORA o CELULAR","Matias Sambrano","Ago 25",null],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Matias Sambrano","Ago 25",0.1],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Ago 25",0.0],["Resuelta","ADMINISTRACION","PC, IMPRESORA o CELULAR","Matias Sambrano","Ago 25",0.2],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Matias Sambrano","Ago 25",0.9],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","Ago 25",0.0],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","Ago 25",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Ago 25",88.7],["Resuelta","REPUESTOS - COMPRAS","HARDWARE - OTROS","Matias Sambrano","Ago 25",88.6],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Ago 25",48.3],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS EDILICIAS","Martin Clerici","Ago 25",0.1],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Ago 25",53.6],["Resuelta","TALLER","SISTEMA o APLICACION","Matias Sambrano","Ago 25",4.6],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Ago 25",507.7],["Resuelta","ADMINISTRACION","PC, IMPRESORA o CELULAR","Matias Sambrano","Ago 25",0.7],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Ago 25",2.5],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Jul 25",0.1],["Resuelta","HELPDESK","DESCARGA DE CAMARAS EDILICIAS","Martin Clerici","Jul 25",32.3],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Jul 25",0.1],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Jul 25",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Jul 25",1.7],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Jul 25",0.0],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Matias Sambrano","Jul 25",5.3],["Resuelta","ADMINISTRACION","DESCARGA DE CAMARAS EDILICIAS","Martin Clerici","Jul 25",0.0],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Jul 25",0.3],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Matias Sambrano","Jul 25",2.1],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",2.6],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Jul 25",0.1],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Jul 25",2.7],["Resuelta","HELPDESK","HARDWARE - OTROS","Martin Clerici","Jul 25",0.1],["Resuelta","HELPDESK","DESCARGA DE CAMARAS EDILICIAS","Martin Clerici","Jul 25",2.7],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Jul 25",0.1],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",3.1],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Jul 25",1.6],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",null],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",52.0],["Resuelta","REPUESTOS - COMPRAS","HARDWARE - OTROS","Matias Sambrano","Jul 25",59.6],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Matias Sambrano","Jul 25",52.1],["Resuelta","REPUESTOS - COMPRAS","PC, IMPRESORA o CELULAR","Matias Sambrano","Jul 25",285.3],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",172.1],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Matias Sambrano","Jul 25",91.9],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Matias Sambrano","Jul 25",91.9],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",null],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",0.1],["Resuelta","RECEPCION","PC, IMPRESORA o CELULAR","Matias Sambrano","Jul 25",29.9],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",168.9],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",74.4],["Resuelta","REPUESTOS - COMPRAS","PC, IMPRESORA o CELULAR","Matias Sambrano","Jul 25",0.8],["Resuelta","ADMINISTRACION","DESCARGA DE CAMARAS EDILICIAS","Matias Sambrano","Jul 25",0.1],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Jul 25",0.7],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Jul 25",433.4],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Jul 25",1.8],["Resuelta","REPUESTOS - COMPRAS","PC, IMPRESORA o CELULAR","Matias Sambrano","Jul 25",115.9],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Jul 25",1.9],["Resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jul 25",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Jun 25",null],["No resuelta","HELPDESK","HARDWARE - OTROS","Matias Sambrano","Jun 25",null],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Jun 25",533.8],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Jun 25",58.8],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","Jun 25",3.0],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","Jun 25",0.0],["Resuelta","TALLER","PC, IMPRESORA o CELULAR","Matias Sambrano","Jun 25",5.1],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Jun 25",5.1],["Resuelta","TRAFICO","SISTEMA o APLICACION","Matias Sambrano","Jun 25",5.1],["Resuelta","HELPDESK","EQUIPOS SUBE","Matias Sambrano","Jun 25",101.6],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Jun 25",0.0],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Jun 25",482.7],["Resuelta","OFICINA TÉCNICA","DESCARGA DE CAMARAS","Martin Clerici","Jun 25",0.5],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","Jun 25",0.2],["Resuelta","REPUESTOS - COMPRAS","HARDWARE","Martin Clerici","Jun 25",0.2],["No resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Jun 25",null],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Jun 25",163.6],["Resuelta","HELPDESK","HARDWARE","Martin Clerici","Jun 25",1.6],["Resuelta","HELPDESK","EQUIPOS SUBE","Matias Sambrano","Jun 25",2.6],["Resuelta","HELPDESK","EQUIPOS SUBE","Matias Sambrano","Jun 25",0.3],["Resuelta","OFICINA TÉCNICA","HARDWARE","Martin Clerici","Jun 25",0.0],["Resuelta","HELPDESK","HARDWARE","Martin Clerici","Jun 25",0.0],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Jun 25",161.1],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Jun 25",163.8],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","Jun 25",0.0],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","Jun 25",0.0],["Resuelta","RECEPCION","DESCARGA DE CAMARAS","Martin Clerici","May 25",0.9],["Resuelta","REPUESTOS - COMPRAS","SISTEMA o APLICACION","Martin Clerici","May 25",0.9],["Resuelta","TALLER","DESCARGA DE CAMARAS","Martin Clerici","May 25",0.5],["Resuelta","BOLETERIA","DESCARGA DE CAMARAS","Martin Clerici","May 25",null],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","May 25",0.0],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","May 25",0.1],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","May 25",0.0],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","May 25",0.0],["Resuelta","BOLETERIA","HARDWARE","Martin Clerici","May 25",285.6],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","May 25",22.4],["Resuelta","BOLETERIA","PC, IMPRESORA o CELULAR","Martin Clerici","May 25",0.0],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","May 25",1.8],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","May 25",1.8],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS","Martin Clerici","May 25",0.4],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","May 25",0.0],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","May 25",1.4],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Matias Sambrano","May 25",28.5],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","May 25",0.0],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","May 25",68.8],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","May 25",96.2],["Resuelta","HELPDESK","SISTEMA o APLICACION","Martin Clerici","May 25",0.0],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","May 25",0.0],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","May 25",0.0],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","May 25",0.1],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Matias Sambrano","May 25",0.8],["Resuelta","CALIDAD - SEG. VIAL","PC, IMPRESORA o CELULAR","Matias Sambrano","May 25",null],["Resuelta","SEGURIDAD","HARDWARE","Matias Sambrano","May 25",355.7],["Resuelta","TRAFICO","PC, IMPRESORA o CELULAR","Matias Sambrano","May 25",1.4],["Resuelta","SEGURIDAD","PC, IMPRESORA o CELULAR","Matias Sambrano","May 25",0.8],["Resuelta","CALIDAD - SEG. VIAL","DESCARGA DE CAMARAS","Martin Clerici","May 25",0.0],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","May 25",4.3],["Resuelta","HELPDESK","DESCARGA DE CAMARAS","Martin Clerici","May 25",20.9],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","May 25",null],["Resuelta","HELPDESK","HARDWARE","Martin Clerici","May 25",0.1],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","May 25",0.1],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","May 25",4.5],["Resuelta","HELPDESK","HARDWARE","Martin Clerici","May 25",0.0],["Resuelta","TALLER","EQUIPOS SUBE","Martin Clerici","May 25",1.9],["Resuelta","TALLER","EQUIPOS SUBE","Matias Sambrano","May 25",1.1],["Resuelta","REPUESTOS - COMPRAS","PC, IMPRESORA o CELULAR","Matias Sambrano","May 25",0.3],["Resuelta","TALLER","EQUIPOS SUBE","Matias Sambrano","May 25",1.5],["Resuelta","RECEPCION","SISTEMA o APLICACION","Matias Sambrano","May 25",1.7],["Resuelta","REPUESTOS - COMPRAS","PC, IMPRESORA o CELULAR","Matias Sambrano","May 25",1.6],["Resuelta","HELPDESK","EQUIPOS SUBE","Matias Sambrano","May 25",0.4],["Resuelta","HELPDESK","EQUIPOS SUBE","Matias Sambrano","Abr 25",111.4],["Resuelta","CAPITAL HUMANO","PC, IMPRESORA o CELULAR","Matias Sambrano","Abr 25",670.5],["Resuelta","CALIDAD - SEG. VIAL","HARDWARE","Matias Sambrano","Abr 25",139.4],["Resuelta","TALLER","HARDWARE","Martin Clerici","Abr 25",0.0],["Resuelta","ADMINISTRACION","HARDWARE","Martin Clerici","Abr 25",0.0],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","Abr 25",0.1],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","Abr 25",0.1],["Resuelta","ADMINISTRACION","PC, IMPRESORA o CELULAR","Matias Sambrano","Abr 25",0.5],["Resuelta","HELPDESK","EQUIPOS SUBE","Matias Sambrano","Abr 25",2.1],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","Abr 25",73.2],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Martin Clerici","Abr 25",68.3],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","Abr 25",263.3],["Resuelta","CALIDAD - SEG. VIAL","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",23.9],["Resuelta","RECEPCION","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",19.0],["Resuelta","HELPDESK","EQUIPOS SUBE","Martin Clerici","Abr 25",0.0],["Resuelta","CALIDAD - SEG. VIAL","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",2.0],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 25",0.0],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","Abr 25",151.9],["Resuelta","CALIDAD - SEG. VIAL","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",44.7],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Abr 25",1.4],["Resuelta","RECEPCION","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",19.8],["Resuelta","CALIDAD - SEG. VIAL","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",0.6],["Resuelta","REPUESTOS - COMPRAS","PC, IMPRESORA o CELULAR","Matias Sambrano","Abr 25",55.4],["Resuelta","TALLER","EQUIPOS SUBE","Matias Sambrano","Abr 25",0.1],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Abr 25",75.8],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Abr 25",190.6],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",7.4],["Resuelta","CALIDAD - SEG. VIAL","DESCARGA DE CAMARAS","Martin Clerici","Abr 25",7.4],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","Abr 25",88.6],["Resuelta","TALLER","SISTEMA o APLICACION","Martin Clerici","Abr 25",0.0],["Resuelta","HELPDESK","HARDWARE","Martin Clerici","Abr 25",622.4],["Resuelta","HELPDESK","HARDWARE","Martin Clerici","Abr 25",503.5],["Resuelta","CAPITAL HUMANO","SISTEMA o APLICACION","Martin Clerici","Abr 25",449.7],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Abr 25",91.2],["Resuelta","HELPDESK","PC, IMPRESORA o CELULAR","Martin Clerici","Abr 25",0.3],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 25",264.3],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS","Martin Clerici","Abr 25",24.9],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Matias Sambrano","Abr 25",0.1],["Resuelta","HELPDESK","EQUIPOS SUBE","Matias Sambrano","Abr 25",0.7],["Resuelta","HELPDESK","HARDWARE","Matias Sambrano","Abr 25",222.8],["Resuelta","RECEPCION","SISTEMA o APLICACION","Matias Sambrano","Abr 25",2.4],["Resuelta","CALIDAD - SEG. VIAL","SISTEMA o APLICACION","Matias Sambrano","Abr 25",2.4],["Resuelta","RECEPCION","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",37.0],["Resuelta","ADMINISTRACION","EQUIPOS SUBE","Matias Sambrano","Abr 25",7.2],["Resuelta","CALIDAD - SEG. VIAL","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",44.1],["Resuelta","CALIDAD - SEG. VIAL","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",53.2],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Martin Clerici","Abr 25",1.6],["Resuelta","HELPDESK","HARDWARE","Martin Clerici","Abr 25",0.1],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",84.4],["Resuelta","ADMINISTRACION","SISTEMA o APLICACION","Matias Sambrano","Abr 25",0.5],["Resuelta","CALIDAD - SEG. VIAL","HARDWARE","Matias Sambrano","Abr 25",52.4],["Resuelta","CAPITAL HUMANO","HARDWARE","Martin Clerici","Abr 25",2.7],["Resuelta","TRAFICO","PC, IMPRESORA o CELULAR","Martin Clerici","Abr 25",46.8],["Resuelta","OFICINA TÉCNICA","SISTEMA o APLICACION","Martin Clerici","Abr 25",5.8],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",61.1],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Abr 25",89.4],["Resuelta","REPUESTOS","PC, IMPRESORA o CELULAR","Martin Clerici","Abr 25",89.4],["Resuelta","HELPDESK","EQUIPOS SUBE","Matias Sambrano","Abr 25",1.7],["Resuelta","RECEPCION","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",93.5],["Resuelta","CALIDAD - SEG. VIAL","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",96.2],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",7.4],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",18.8],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Abr 25",116.2],["Resuelta","BOLETERIA","SISTEMA o APLICACION","Martin Clerici","Abr 25",0.1],["Resuelta","CAPITAL HUMANO","DESCARGA DE CAMARAS","Matias Sambrano","Abr 25",0.0],["Resuelta","HELPDESK","SISTEMA o APLICACION","Matias Sambrano","Abr 25",0.0],["Resuelta","REPUESTOS","PC, IMPRESORA o CELULAR","Martin Clerici","Abr 25",0.9],["Resuelta","HELPDESK","Sin cat.","Matias Sambrano","Abr 25",0.2],["Resuelta","HELPDESK","Sin cat.","Martin Clerici","Abr 25",0.0],["Resuelta","HELPDESK","Sin cat.","Matias Sambrano","Abr 25",0.2],["Resuelta","HELPDESK","Sin cat.","Matias Sambrano","Abr 25",null]];
// DESC: [interno, estado, usuario, tipo, cam, dur, mes]
const DESC=[["5","OK","Sin usuario","Coches","Todas",1.0,"Jun 25"],["25","OK","Sin usuario","Coches","Frontal y cabina",3.2,"Jun 25"],["10","OK","Sin usuario","Coches","Todas",2.0,"Jul 25"],["69","OK","Sin usuario","Coches","Todas",2.0,"Jul 25"],["6","OK","Sin usuario","Coches","Todas",2.0,"Jul 25"],["48","OK","Sin usuario","Coches","Todas",1.0,"Jul 25"],["65","OK","Sin usuario","Coches","Todas",2.0,"Jul 25"],["53","OK","Sin usuario","Coches","Todas",2.0,"Jul 25"],["63","OK","Sin usuario","Coches","Todas",1.5,"Jul 25"],["69","OK","Sin usuario","Coches","Todas",1.0,"Jul 25"],["13","OK","Sin usuario","Coches","Todas",2.0,"Jul 25"],["26","OK","Sin usuario","Coches","Todas",1.0,"Jul 25"],["34","OK","Sin usuario","Coches","Todas",1.0,"Jul 25"],["52","OK","Sin usuario","Coches","Todas",1.0,"Jul 25"],["1","OK","Sin usuario","Coches","Todas",3.0,"Jul 25"],["14","OK","Sin usuario","Coches","Todas",1.0,"Jul 25"],["34","OK","Sin usuario","Coches","Todas",2.0,"Jul 25"],["13","OK","Sin usuario","Coches","Todas",2.2,"Jul 25"],["13","OK","Sin usuario","Coches","Todas",1.0,"Jul 25"],["108","OK","Matias Sambrano","Cámaras Coches","Todas",2.5,"Jul 25"],["14","OK","Sin usuario","Coches","Todas",3.0,"Jul 25"],["2","OK","Sin usuario","Coches","Cabina",9.0,"Jul 25"],["9","OK","Sin usuario","Coches","Cabina",6.5,"Jul 25"],["9","OK","Sin usuario","Coches","Cabina",8.5,"Jul 25"],["9","OK","Sin usuario","Coches","Cabina",6.5,"Jul 25"],["32","OK","Sin usuario","Coches","Todas",1.0,"Jul 25"],["57","OK","Sin usuario","Coches","Todas",2.0,"Jul 25"],["1","OK","Sin usuario","Coches","Todas",1.0,"Jul 25"],["3","OK","Sin usuario","Coches","Todas",2.0,"Jul 25"],["10","OK","Matias Sambrano","Coches","Todas",2.0,"Jul 25"],["18","OK","Sin usuario","Coches","Todas",1.0,"Jul 25"],["34","OK","Matias Sambrano","Coches","Todas",1.0,"Jul 25"],["66","OK","Ivan Fuentes","Coches","Todas",1.0,"Jul 25"],["34","OK","Ivan Fuentes","Coches","Todas",1.0,"Jul 25"],["46","OK","Angel Castarlenas","Coches","Todas",2.0,"Jul 25"],["4","OK","Alejandro Cortizo","Coches","Frontal y cabina",1.0,"Jul 25"],["19","OK","Iván Leonel Noé","Coches","Frontal y cabina",1.0,"Ago 25"],["49","OK","Mayra Díaz","Coches","Solo interior",1.0,"Ago 25"],["113","OK","Angel Castarlenas","Coches","Todas",6.2,"Ago 25"],["59","OK","Ivan Fuentes","Coches","Todas",1.0,"Ago 25"],["3","OK","Amalia Larrousse","Coches","Todas",1.0,"Ago 25"],["43","OK","Emiliano Fuentes","Coches","Frontal",3.0,"Ago 25"],["70","OK","Recepción","Coches","Todas",0.5,"Ago 25"],["41","OK","Emiliano Fuentes","Coches","Frontal y cabina",3.0,"Ago 25"],["34","OK","Julieta Soria","Coches","Todas",2.2,"Ago 25"],["68","OK","Julieta Soria","Coches","Todas",2.5,"Ago 25"],["10","OK","Recepción","Coches","Cabina",0.7,"Ago 25"],["10","OK","Ivan Fuentes","Coches","Todas",1.0,"Ago 25"],["60","OK","Recepción","Coches","Frontal",0.4,"Ago 25"],["47","OK","Angel Castarlenas","Coches","Solo interior",1.8,"Ago 25"],["13","OK","Julieta Soria","Coches","Todas",2.0,"Ago 25"],["49","OK","Mayra Díaz","Coches","Todas",1.5,"Ago 25"],["9","OK","Laura Salvucci","Coches","Cabina",7.5,"Ago 25"],["9","OK","Laura Salvucci","Coches","Cabina",8.0,"Ago 25"],["9","OK","Laura Salvucci","Coches","Cabina",7.5,"Ago 25"],["62","OK","Angel Castarlenas","Coches","Solo interior",1.5,"Ago 25"],["9","OK","Julieta Soria","Coches","Frontal y cabina",2.0,"Ago 25"],["4","OK","Julieta Soria","Coches","Todas",2.0,"Ago 25"],["50","OK","Recepción","Coches","Todas",0.3,"Ago 25"],["23","OK","Verónica Lineros","Coches","Frontal y cabina",2.5,"Ago 25"],["48","OK","Emiliano Fuentes","Coches","Frontal",2.0,"Ago 25"],["29","OK","Recepción","Coches","Todas",0.4,"Ago 25"],["38","OK","Mayra Díaz","Coches","Todas",1.0,"Ago 25"],["15","OK","Ivan Fuentes","Coches","Todas",1.0,"Ago 25"],["68","OK","Mayra Díaz","Coches","Todas",0.8,"Ago 25"],["3","OK","Emiliano Fuentes","Coches","Frontal y cabina",2.0,"Ago 25"],["15","OK","Julieta Soria","Coches","Frontal y cabina",2.0,"Sep 25"],["107","OK","Angel Castarlenas","Coches","Solo interior",14.0,"Sep 25"],["60","OK","Recepción","Coches","Todas",2.3,"Sep 25"],["27","OK","Julieta Soria","Coches","Frontal y cabina",2.0,"Sep 25"],["63","OK","Julieta Soria","Coches","Cabina",2.0,"Sep 25"],["66","OK","Recepción","Coches","Frontal",0.6,"Sep 25"],["10","OK","Recepción","Coches","Frontal",0.2,"Sep 25"],["8","OK","Recepción","Coches","Frontal",0.2,"Sep 25"],["9","OK","Recepción","Coches","Todas",0.3,"Sep 25"],["7","OK","Ivan Fuentes","Coches","Todas",1.0,"Sep 25"],["43","OK","David Mattei","Coches","Solo interior",1.5,"Sep 25"],["9","OK","Ivan Fuentes","Coches","Todas",1.0,"Sep 25"],["17","OK","Recepción","Coches","Todas",0.4,"Sep 25"],["67","OK","Julieta Soria","Coches","Todas",2.0,"Sep 25"],["67","OK","Emiliano Fuentes","Cámaras Coches","Cabina",2.5,"Sep 25"],["13","OK","Julieta Soria","Coches","Todas",2.0,"Sep 25"],["24","OK","Ivan Fuentes","Coches","Todas",1.0,"Sep 25"],["4","OK","Angel Castarlenas","Coches","Solo interior",2.0,"Sep 25"],["7","OK","Julieta Soria","Coches","Todas",2.0,"Sep 25"],["24","OK","Juan Pablo Porcel","Coches","Cabina",0.8,"Sep 25"],["47","OK","Recepción","Coches","Todas",null,"Sep 25"],["33","OK","Ivan Fuentes","Coches","Todas",1.0,"Sep 25"],["61","OK","Emiliano Fuentes","Coches","Frontal y cabina",2.0,"Sep 25"],["105","OK","Angel Castarlenas","Coches","Solo interior",3.0,"Sep 25"],["60","OK","Recepción","Coches","Todas",0.5,"Sep 25"],["12","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Sep 25"],["1","OK","Laura Salvucci","Cámaras Coches","Cabina",8.5,"Sep 25"],["61","OK","Julieta Soria","Cámaras Coches","Cabina",3.0,"Sep 25"],["69","OK","Recepción","Cámaras Coches","Todas",0.3,"Oct 25"],["?","OK","Julieta Soria","Cámaras Edilicias","Sin especificar",3.0,"Oct 25"],["43","OK","Angel Castarlenas","Cámaras Coches","Solo interior",5.0,"Oct 25"],["32","OK","Recepción","Cámaras Coches","Frontal y cabina",0.4,"Oct 25"],["33","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Oct 25"],["49","OK","Emiliano Fuentes","Cámaras Coches","Cabina",1.5,"Oct 25"],["?","OK","Emiliano Fuentes","Cámaras Edilicias","Sin especificar",2.0,"Oct 25"],["30","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Oct 25"],["33","OK","Recepción","Cámaras Coches","Frontal y cabina",0.5,"Oct 25"],["2","OK","Mayra Díaz","Cámaras Coches","Todas",1.0,"Oct 25"],["68","OK","Mayra Díaz","Cámaras Coches","Todas",1.1,"Oct 25"],["71","OK","Angel Castarlenas","Cámaras Coches","Solo interior",1.2,"Oct 25"],["15","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Oct 25"],["11","OK","Recepción","Cámaras Coches","Todas",0.5,"Oct 25"],["57","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Oct 25"],["29","OK","Mayra Díaz","Cámaras Coches","Todas",1.5,"Oct 25"],["29","OK","Angel Castarlenas","Cámaras Coches","Solo interior",8.0,"Oct 25"],["4","OK","Ivan Fuentes","Cámaras Coches","Todas",1.5,"Oct 25"],["3","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Oct 25"],["9","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Oct 25"],["102","OK","Mayra Díaz","Cámaras Coches","Todas",1.0,"Oct 25"],["69","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Oct 25"],["63","OK","Mayra Díaz","Cámaras Coches","Todas",1.0,"Oct 25"],["46","OK","Angel Castarlenas","Cámaras Coches","Solo interior",5.0,"Oct 25"],["44","OK","Recepción","Cámaras Coches","Cabina",0.4,"Oct 25"],["52","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Oct 25"],["3","OK","Recepción","Cámaras Coches","Frontal y cabina",0.5,"Oct 25"],["5","OK","Mayra Díaz","Cámaras Coches","Todas",1.0,"Oct 25"],["43","OK","Mayra Díaz","Cámaras Coches","Frontal y cabina",0.8,"Oct 25"],["41","OK","Emiliano Fuentes","Cámaras Coches","Frontal y cabina",2.0,"Oct 25"],["?","OK","Recepción","Cámaras Edilicias","Sin especificar",0.7,"Oct 25"],["53","OK","Recepción","Cámaras Coches","Frontal y cabina",0.5,"Oct 25"],["107","OK","Angel Castarlenas","Cámaras Coches","Solo interior",2.0,"Oct 25"],["7","OK","Mayra Díaz","Cámaras Coches","Todas",1.0,"Nov 25"],["?","OK","Julieta Soria","Cámaras Edilicias","Sin especificar",2.0,"Nov 25"],["30","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Nov 25"],["?","OK","Recepción","Cámaras Edilicias","Sin especificar",96.6,"Nov 25"],["?","OK","Recepción","Cámaras Edilicias","Sin especificar",null,"Nov 25"],["?","OK","Recepción","Cámaras Edilicias","Sin especificar",0.4,"Nov 25"],["13","OK","Recepción","Cámaras Coches","Frontal y cabina",0.4,"Nov 25"],["4","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Nov 25"],["?","OK","Alejandro Cortizo","Cámaras Edilicias","Sin especificar",2.0,"Nov 25"],["47","OK","Recepción","Cámaras Coches","Todas",0.6,"Nov 25"],["64","OK","Recepción","Cámaras Coches","Todas",0.4,"Nov 25"],["67","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Nov 25"],["?","OK","Amalia Larrousse","Cámaras Edilicias","Sin especificar",1.0,"Nov 25"],["65","OK","Recepción","Cámaras Coches","Todas",0.5,"Nov 25"],["5","OK","Recepción","Cámaras Coches","Todas",0.5,"Nov 25"],["19","OK","Emiliano Fuentes","Cámaras Coches","Frontal y cabina",2.0,"Nov 25"],["66","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Nov 25"],["32","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Nov 25"],["19","OK","Recepción","Cámaras Coches","Todas",72.7,"Nov 25"],["49","OK","Alejandro Cortizo","Cámaras Coches","Todas",5.0,"Nov 25"],["?","OK","Mayra Díaz","Cámaras Edilicias","Sin especificar",0.8,"Nov 25"],["47","OK","Angel Castarlenas","Cámaras Coches","Solo interior",1.5,"Nov 25"],["69","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Nov 25"],["19","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Nov 25"],["108","OK","Mayra Díaz","Cámaras Coches","Todas",0.8,"Nov 25"],["21","OK","Emiliano Fuentes","Cámaras Coches","Frontal y cabina",2.5,"Nov 25"],["8","OK","Recepción","Cámaras Coches","Frontal y cabina",null,"Nov 25"],["10","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Nov 25"],["23","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Dic 25"],["54","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Dic 25"],["6","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Dic 25"],["60","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Dic 25"],["?","OK","Julieta Soria","Cámaras Edilicias","Sin especificar",5.0,"Dic 25"],["13","OK","Mayra Díaz","Cámaras Coches","Todas",1.3,"Dic 25"],["?","OK","Julieta Soria","Cámaras Edilicias","Sin especificar",8.0,"Dic 25"],["70","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Dic 25"],["113","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Dic 25"],["110","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Dic 25"],["1","OK","Recepción","Cámaras Coches","Todas",0.3,"Dic 25"],["5","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Dic 25"],["42","OK","Recepción","Cámaras Coches","Frontal y cabina",0.4,"Dic 25"],["30","OK","Laura Salvucci","Cámaras Coches","Cabina",1.9,"Dic 25"],["30","OK","Laura Salvucci","Cámaras Coches","Cabina",6.3,"Dic 25"],["53","OK","Laura Salvucci","Cámaras Coches","Cabina",1.9,"Dic 25"],["53","OK","Laura Salvucci","Cámaras Coches","Cabina",6.4,"Dic 25"],["26","OK","Laura Salvucci","Cámaras Coches","Cabina",8.5,"Dic 25"],["1","OK","Laura Salvucci","Cámaras Coches","Cabina",7.0,"Dic 25"],["16","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Dic 25"],["68","OK","Julieta Soria","Cámaras Coches","Todas",3.0,"Dic 25"],["11","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Dic 25"],["67","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Dic 25"],["7","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Dic 25"],["5","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Dic 25"],["53","OK","Julieta Soria","Cámaras Coches","Todas",1.8,"Dic 25"],["53","OK","Julieta Soria","Cámaras Coches","Todas",5.5,"Dic 25"],["53","OK","Julieta Soria","Cámaras Coches","Todas",1.8,"Dic 25"],["53","OK","Julieta Soria","Cámaras Coches","Todas",7.0,"Dic 25"],["71","OK","Angel Castarlenas","Cámaras Coches","Solo interior",3.5,"Dic 25"],["29","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Dic 25"],["7","OK","Recepción","Cámaras Coches","Todas",1.0,"Dic 25"],["55","OK","David Mattei","Cámaras Coches","Frontal y cabina",0.5,"Dic 25"],["19","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Dic 25"],["34","OK","Recepción","Cámaras Coches","Todas",121.0,"Dic 25"],["20","OK","Recepción","Cámaras Coches","Frontal y cabina",0.4,"Dic 25"],["105","OK","Verónica Lineros","Cámaras Coches","Todas",2.0,"Dic 25"],["?","OK","Recepción","Cámaras Edilicias","Sin especificar",0.3,"Dic 25"],["10","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Dic 25"],["7","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Dic 25"],["7","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Dic 25"],["34","OK","Julieta Soria","Cámaras Coches","Todas",27.0,"Dic 25"],["15","OK","Angel Castarlenas","Cámaras Coches","Todas",2.0,"Dic 25"],["45","OK","Verónica Lineros","Cámaras Coches","Cabina",1.0,"Dic 25"],["22","OK","Ivan Fuentes","Cámaras Coches","Todas",1.5,"Ene 26"],["?","OK","Mayra Díaz","Cámaras Edilicias","Sin especificar",0.3,"Ene 26"],["5","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Ene 26"],["20","OK","Recepción","Cámaras Coches","Todas",0.5,"Ene 26"],["49","OK","Angel Castarlenas","Cámaras Coches","Solo interior",2.5,"Ene 26"],["50","OK","Emiliano Fuentes","Cámaras Coches","Puerta pasajeros/trasera",null,"Ene 26"],["23","OK","Recepción","Cámaras Coches","Todas",0.5,"Ene 26"],["4","OK","Mayra Díaz","Cámaras Coches","Todas",1.0,"Ene 26"],["12","OK","Mayra Díaz","Cámaras Coches","Todas",1.0,"Ene 26"],["15","OK","Recepción","Cámaras Coches","Frontal y cabina",0.5,"Ene 26"],["41","OK","Mayra Díaz","Cámaras Coches","Todas",1.0,"Feb 26"],["66","OK","Mayra Díaz","Cámaras Coches","Todas",1.0,"Feb 26"],["14","OK","Mayra Díaz","Cámaras Coches","Todas",1.0,"Feb 26"],["34","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Feb 26"],["27","OK","Mayra Díaz","Cámaras Coches","Todas",1.0,"Feb 26"],["25","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Feb 26"],["11","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Feb 26"],["50","OK","Mayra Díaz","Cámaras Coches","Todas",0.5,"Feb 26"],["50","OK","Alejandro Cortizo","Cámaras Coches","Todas",10.7,"Feb 26"],["44","OK","Angel Castarlenas","Cámaras Coches","Solo interior",2.0,"Feb 26"],["55","OK","Ivan Fuentes","Cámaras Coches","Todas",0.6,"Feb 26"],["21","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Feb 26"],["53","OK","David Mattei","Cámaras Coches","Frontal y cabina",null,"Feb 26"],["5","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Feb 26"],["4","OK","Recepción","Cámaras Coches","Todas",0.6,"Feb 26"],["66","OK","Ivan Fuentes","Cámaras Coches","Todas",2.0,"Feb 26"],["34","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Feb 26"],["13","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Feb 26"],["9","OK","Julieta Soria","Cámaras Coches","Cabina",2.0,"Feb 26"],["29","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Feb 26"],["9","OK","Verónica Lineros","Cámaras Coches","Todas",2.0,"Feb 26"],["9","OK","Verónica Lineros","Cámaras Coches","Todas",2.0,"Feb 26"],["15","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Feb 26"],["23","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Feb 26"],["34","OK","Verónica Lineros","Cámaras Coches","Todas",1.0,"Feb 26"],["15","OK","Iván Leonel Noé","Cámaras Coches","Todas",9.0,"Feb 26"],["19","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Feb 26"],["48","OK","Iván Leonel Noé","Cámaras Coches","Cabina",5.0,"Feb 26"],["66","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Feb 26"],["12","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Feb 26"],["57","OK","Emiliano Fuentes","Cámaras Coches","Frontal y cabina",3.0,"Feb 26"],["?","OK","Mayra Díaz","Cámaras Edilicias","Sin especificar",1.8,"Mar 26"],["?","OK","Mayra Díaz","Cámaras Edilicias","Sin especificar",0.8,"Mar 26"],["56","OK","Angel Castarlenas","Cámaras Coches","Solo interior",null,"Mar 26"],["53","OK","Recepción","Cámaras Coches","Frontal y cabina",0.8,"Mar 26"],["17","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Mar 26"],["6","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Mar 26"],["47","OK","Iván Leonel Noé","Cámaras Coches","Cabina",3.0,"Mar 26"],["54","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Mar 26"],["55","OK","Recepción","Cámaras Coches","Todas",0.5,"Mar 26"],["21","OK","Recepción","Cámaras Coches","Todas",0.8,"Mar 26"],["?","OK","Luca Ottuzzi","Cámaras Edilicias","Sin especificar",5.0,"Mar 26"],["61","OK","Ivan Fuentes","Cámaras Coches","Frontal y cabina",1.0,"Mar 26"],["65","OK","Julieta Soria","Cámaras Coches","Todas",4.0,"Mar 26"],["7","OK","Mario Galdón","Cámaras Coches","Todas",8.0,"Mar 26"],["17","OK","Mario Galdón","Cámaras Coches","Todas",8.0,"Mar 26"],["26","OK","Mario Galdón","Cámaras Coches","Todas",8.0,"Mar 26"],["14","OK","Matias Sambrano","Cámaras Coches","Todas",2.0,"Mar 26"],["46","OK","Angel Castarlenas","Cámaras Coches","Solo interior",2.5,"Mar 26"],["10","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Mar 26"],["67","OK","Julieta Soria","Cámaras Coches","Todas",26.0,"Mar 26"],["51","OK","Recepción","Cámaras Coches","Todas",0.6,"Mar 26"],["60","OK","Recepción","Cámaras Coches","Todas",0.5,"Mar 26"],["15","OK","Recepción","Cámaras Coches","Frontal y cabina",0.7,"Mar 26"],["12","OK","Recepción","Cámaras Coches","Frontal y cabina",0.6,"Mar 26"],["57","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Mar 26"],["7","OK","Julieta Soria","Cámaras Coches","Todas",8.5,"Mar 26"],["33","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Mar 26"],["67","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Mar 26"],["4","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Mar 26"],["7","OK","Julieta Soria","Cámaras Coches","Cabina",10.0,"Mar 26"],["7","OK","Julieta Soria","Cámaras Coches","Cabina",8.5,"Mar 26"],["55","OK","Matias Sambrano","Cámaras Coches","Todas",1.0,"Mar 26"],["23","OK","Julieta Soria","Cámaras Coches","Cabina",7.5,"Mar 26"],["6","OK","Julieta Soria","Cámaras Coches","Cabina",1.0,"Mar 26"],["26","OK","Julieta Soria","Cámaras Coches","Cabina",9.0,"Mar 26"],["43","OK","Angel Castarlenas","Cámaras Coches","Todas",5.5,"Mar 26"],["55","OK","Ivan Fuentes","Cámaras Coches","Todas",1.5,"Mar 26"],["29","OK","Recepción","Cámaras Coches","Todas",0.4,"Mar 26"],["4","OK","Julieta Soria","Cámaras Coches","Todas",null,"Mar 26"],["62","OK","Iván Leonel Noé","Cámaras Coches","Frontal y cabina",5.0,"Mar 26"],["15","OK","Iván Leonel Noé","Cámaras Coches","Cabina",2.0,"Mar 26"],["107","OK","Ivan Fuentes","Cámaras Coches","Solo interior",34.0,"Mar 26"],["34","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Mar 26"],["?","OK","Luca Ottuzzi","Cámaras Edilicias","Sin especificar",6.0,"Mar 26"],["?","OK","Luca Ottuzzi","Cámaras Edilicias","Sin especificar",3.0,"Mar 26"],["?","OK","Luca Ottuzzi","Cámaras Edilicias","Sin especificar",5.0,"Mar 26"],["?","OK","Luca Ottuzzi","Cámaras Edilicias","Sin especificar",3.4,"Mar 26"],["67","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Mar 26"],["31","OK","Recepción","Cámaras Coches","Todas",0.5,"Mar 26"],["?","OK","Julieta Soria","Cámaras Edilicias","Sin especificar",8.5,"Mar 26"],["46","OK","Recepción","Cámaras Coches","Frontal y cabina",0.8,"Mar 26"],["110","OK","Angel Castarlenas","Cámaras Coches","Solo interior",8.0,"Mar 26"],["17","OK","Recepción","Cámaras Coches","Todas",0.6,"Mar 26"],["26","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Mar 26"],["113","OK","Angel Castarlenas","Cámaras Coches","Solo interior",6.0,"Mar 26"],["59","OK","Recepción","Cámaras Coches","Todas",0.8,"Abr 26"],["47","OK","Recepción","Cámaras Coches","Todas",0.8,"Abr 26"],["27","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Abr 26"],["39","OK","Recepción","Cámaras Coches","Todas",0.3,"Abr 26"],["48","OK","Recepción","Cámaras Coches","Todas",0.5,"Abr 26"],["32","OK","Ivan Fuentes","Cámaras Coches","Frontal y cabina",1.0,"Abr 26"],["110","OK","Julieta Soria","Cámaras Coches","Cabina",16.0,"Abr 26"],["110","OK","Julieta Soria","Cámaras Coches","Cabina",21.0,"Abr 26"],["3","OK","Julieta Soria","Cámaras Coches","Todas",6.5,"Abr 26"],["3","OK","Julieta Soria","Cámaras Coches","Todas",4.0,"Abr 26"],["29","OK","Julieta Soria","Cámaras Coches","Todas",2.5,"Abr 26"],["71","OK","Mayra Díaz","Cámaras Coches","Frontal y cabina",1.0,"Abr 26"],["49","OK","Mayra Díaz","Cámaras Coches","Todas",1.0,"Abr 26"],["44","OK","Julieta Soria","Cámaras Coches","Todas",4.5,"Abr 26"],["27","OK","Julieta Soria","Cámaras Coches","Todas",8.5,"Abr 26"],["3","OK","Julieta Soria","Cámaras Coches","Todas",7.5,"Abr 26"],["48","OK","Recepción","Cámaras Coches","Todas",1.1,"Abr 26"],["36","OK","Recepción","Cámaras Coches","Todas",0.7,"Abr 26"],["64","OK","Emiliano Fuentes","Cámaras Coches","Frontal y cabina",null,"Abr 26"],["37","OK","Recepción","Cámaras Coches","Todas",0.5,"Abr 26"],["22","OK","Recepción","Cámaras Coches","Todas",0.5,"Abr 26"],["27","OK","Julieta Soria","Cámaras Coches","Todas",6.0,"Abr 26"],["13","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Abr 26"],["47","OK","Ivan Fuentes","Cámaras Coches","Todas",1.5,"Abr 26"],["52","OK","Ivan Fuentes","Cámaras Coches","Todas",1.5,"Abr 26"],["29","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Abr 26"],["12","OK","Ivan Fuentes","Cámaras Coches","Solo interior",1.0,"Abr 26"],["55","OK","Emiliano Fuentes","Cámaras Coches","Frontal y cabina",3.5,"Abr 26"],["46","OK","Angel Castarlenas","Cámaras Coches","Solo interior",1.8,"Abr 26"],["56","OK","Julieta Soria","Cámaras Coches","Todas",3.0,"Abr 26"],["63","OK","Julieta Soria","Cámaras Coches","Todas",10.0,"Abr 26"],["57","OK","Ivan Fuentes","Cámaras Coches","Todas",1.5,"Abr 26"],["26","OK","Ivan Fuentes","Cámaras Coches","Todas",1.5,"Abr 26"],["49 nuevo","OK","Iván Leonel Noé","Cámaras Coches","Cabina",8.0,"Abr 26"],["41","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Abr 26"],["71","OK","Angel Castarlenas","Cámaras Coches","Solo interior",1.2,"Abr 26"],["55","OK","Recepción","Cámaras Coches","Todas",24.7,"Abr 26"],["1","OK","Julieta Soria","Cámaras Coches","Todas",50.0,"Abr 26"],["55","OK","Recepción","Cámaras Coches","Todas",0.5,"Abr 26"],["29","OK","Recepción","Cámaras Coches","Todas",0.5,"Abr 26"],["108","OK","Jorge Robledo","Cámaras Coches","Cabina",null,"Abr 26"],["63","OK","Julieta Soria","Cámaras Coches","Todas",4.0,"Abr 26"],["63","OK","Julieta Soria","Cámaras Coches","Todas",3.5,"Abr 26"],["13","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Abr 26"],["62","OK","Angel Castarlenas","Cámaras Coches","Solo interior",2.0,"Abr 26"],["44","OK","Emiliano Fuentes","Cámaras Coches","Frontal y cabina",2.5,"Abr 26"],["17","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Abr 26"],["49","OK","Julieta Soria","Cámaras Coches","Todas",8.0,"Abr 26"],["61","OK","Angel Castarlenas","Cámaras Coches","Solo interior",2.0,"Abr 26"],["36","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Abr 26"],["27","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Abr 26"],["62","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Abr 26"],["20","OK","Recepción","Cámaras Coches","Todas",0.5,"Abr 26"],["7","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Abr 26"],["52","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Abr 26"],["60","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Abr 26"],["15","OK","Emiliano Fuentes","Cámaras Coches","Frontal y cabina",2.5,"May 26"],["42","OK","Recepción","Cámaras Coches","Todas",0.5,"May 26"],["?","OK","Amalia Larrousse","Cámaras Edilicias","Sin especificar",1.0,"May 26"],["29","OK","Recepción","Cámaras Coches","Todas",0.6,"May 26"],["19","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"May 26"],["68","OK","Recepción","Cámaras Coches","Todas",0.3,"May 26"],["5","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"May 26"],["?","OK","Ivan Fuentes","Cámaras Edilicias","Sin especificar",1.0,"May 26"],["61","OK","Julieta Soria","Cámaras Coches","Todas",5.0,"May 26"],["19","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"May 26"],["35","OK","Emiliano Fuentes","Cámaras Coches","Frontal y cabina",2.5,"May 26"],["37","OK","Emiliano Fuentes","Cámaras Coches","Frontal y cabina",2.0,"May 26"],["14","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"May 26"],["11","OK","Recepción","Cámaras Coches","Todas",0.6,"May 26"],["39","OK","Julieta Soria","Cámaras Coches","Todas",9.0,"May 26"],["15","OK","Recepción","Cámaras Coches","Todas",0.4,"May 26"],["23","OK","Recepción","Cámaras Coches","Todas",0.4,"May 26"],["34","OK","Recepción","Cámaras Coches","Todas",0.5,"May 26"],["5","OK","Recepción","Cámaras Coches","Todas",0.8,"May 26"],["57","OK","Julieta Soria","Cámaras Coches","Todas",8.0,"May 26"],["40","OK","Julieta Soria","Cámaras Coches","Todas",9.5,"May 26"],["50","OK","Julieta Soria","Cámaras Coches","Todas",9.0,"May 26"],["1","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"May 26"],["30","OK","Recepción","Cámaras Coches","Todas",0.5,"May 26"],["2","OK","Julieta Soria","Cámaras Coches","Todas",3.0,"May 26"],["3","OK","Recepción","Cámaras Coches","Todas",0.3,"May 26"],["62","OK","Emiliano Fuentes","Cámaras Coches","Frontal y cabina",2.9,"May 26"],["56","OK","Recepción","Cámaras Coches","Todas",0.6,"May 26"],["29","OK","Recepción","Cámaras Coches","Todas",24.4,"May 26"],["51","OK","Recepción","Cámaras Coches","Todas",0.3,"May 26"],["63","OK","Julieta Soria","Cámaras Coches","Todas",5.5,"May 26"],["16","OK","Julieta Soria","Cámaras Coches","Todas",7.5,"May 26"],["17","OK","Julieta Soria","Cámaras Coches","Todas",4.0,"May 26"],["?","OK","Julieta Soria","Cámaras Edilicias","Sin especificar",8.0,"May 26"],["?","OK","Julieta Soria","Cámaras Edilicias","Sin especificar",9.0,"May 26"],["66","OK","Mayra Díaz","Cámaras Coches","Frontal y cabina",0.5,"May 26"],["9","OK","Recepción","Cámaras Coches","Frontal y cabina",0.5,"May 26"],["15","OK","Julieta Soria","Cámaras Coches","Todas",null,"May 26"],["19","OK","Ivan Fuentes","Cámaras Coches","Todas",0.5,"May 26"],["?","OK","Ivan Fuentes","Cámaras Edilicias","Sin especificar",1.0,"May 26"],["?","OK","Ivan Fuentes","Cámaras Edilicias","Sin especificar",0.6,"May 26"],["11","OK","Recepción","Cámaras Coches","Todas",0.7,"May 26"],["7","OK","Recepción","Cámaras Coches","Todas",0.6,"May 26"],["?","OK","Julieta Soria","Cámaras Edilicias","Sin especificar",8.0,"May 26"],["3","OK","Ivan Fuentes","Cámaras Coches","Todas",1.0,"May 26"],["16","OK","Julieta Soria","Cámaras Coches","Todas",2.0,"Jun 26"],["6","OK","Recepción","Cámaras Coches","Todas",0.7,"Jun 26"],["12","OK","Recepción","Cámaras Coches","Todas",0.8,"Jun 26"],["25","OK","Recepción","Cámaras Coches","Todas",0.6,"Jun 26"],["3","OK","Recepción","Cámaras Coches","Frontal y cabina",0.3,"Jun 26"],["57","OK","Ivan Fuentes","Cámaras Coches","Todas",1.2,"Jun 26"],["14","OK","Recepción","Cámaras Coches","Todas",0.5,"Jun 26"],["9","OK","Ivan Fuentes","Cámaras Coches","Todas",1.2,"Jun 26"],["43","OK","Angel Castarlenas","Cámaras Coches","1er piso / puerta medio",4.0,"Jun 26"],["15","OK","Ivan Fuentes","Cámaras Coches","Solo interior",2.5,"Jun 26"],["?","OK","Mario Galdón","Cámaras Edilicias","Sin especificar",24.2,"Jun 26"],["8","Pendiente","Angel Castarlenas","Cámaras Coches","Solo interior",2.2,"Jun 26"],["11","Pendiente","Recepción","Cámaras Coches","Frontal y cabina",0.6,"Jun 26"],["54","Pendiente","Ivan Fuentes","Cámaras Coches","Todas",1.5,"Jun 26"],["29","Sin grabaciones","Ivan Fuentes","Coches","Todas",1.0,"Ago 25"],["105","Sin grabaciones","Angel Castarlenas","Coches","Solo interior",3.0,"Ago 25"],["66","Sin grabaciones","Recepción","Coches","Todas",0.9,"Sep 25"],["1","Sin grabaciones","Laura Salvucci","Cámaras Coches","Cabina",9.0,"Sep 25"],["65","Sin grabaciones","Recepción","Cámaras Coches","Frontal",0.4,"Oct 25"],["44","Sin grabaciones","Recepción","Cámaras Coches","Todas",3.3,"Oct 25"],["3","Sin grabaciones","Recepción","Cámaras Coches","Todas",0.5,"Nov 25"],["26","Sin grabaciones","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Nov 25"],["51","Sin grabaciones","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Dic 25"],["25","Sin grabaciones","Laura Salvucci","Cámaras Coches","Cabina",7.3,"Dic 25"],["48","Sin grabaciones","Recepción","Cámaras Coches","Todas",0.7,"Ene 26"],["14","Sin grabaciones","Recepción","Cámaras Coches","Puerta pasajeros/trasera",0.4,"Ene 26"],["14","Sin grabaciones","Recepción","Cámaras Coches","Frontal y cabina",0.5,"Ene 26"],["30","Sin grabaciones","Mayra Díaz","Cámaras Coches","Todas",1.0,"Feb 26"],["?","Sin grabaciones","Ivan Fuentes","Cámaras Edilicias","Sin especificar",1.0,"Mar 26"],["29","Sin grabaciones","Ivan Fuentes","Cámaras Coches","Todas",1.0,"Mar 26"],["29","Sin grabaciones","Mayra Díaz","Cámaras Coches","Todas",1.0,"Mar 26"],["7","Sin grabaciones","Julieta Soria","Cámaras Coches","Cabina",8.0,"Mar 26"],["7","Sin grabaciones","Julieta Soria","Cámaras Coches","Todas",8.0,"Mar 26"],["7","Sin grabaciones","Julieta Soria","Cámaras Coches","Todas",4.0,"Mar 26"],["13","Sin grabaciones","Recepción","Cámaras Coches","Todas",0.5,"Mar 26"],["10","Sin grabaciones","Julieta Soria","Cámaras Coches","Todas",98.2,"Mar 26"],["?","Sin grabaciones","Mayra Díaz","Cámaras Edilicias","Sin especificar",1.0,"Abr 26"],["64","Sin grabaciones","Julieta Soria","Cámaras Coches","Todas",3.5,"Abr 26"],["64","Sin grabaciones","Julieta Soria","Cámaras Coches","Todas",4.0,"Abr 26"],["10","Sin grabaciones","Julieta Soria","Cámaras Coches","Todas",2.5,"Abr 26"],["56","Sin grabaciones","Emiliano Fuentes","Cámaras Coches","Frontal y cabina",3.0,"Abr 26"],["34","Sin grabaciones","Recepción","Cámaras Coches","Todas",0.4,"Abr 26"],["111","Sin grabaciones","Julieta Soria","Cámaras Coches","Todas",5.0,"May 26"]];
// MANT: [interno, estado, mes, problema]
const MANT=[[18,"Resuelta","Jun 25","Fecha/Hora"],[19,"Resuelta","Jun 25","Cámara"],[24,"Resuelta","Jun 25","Sin grabación"],[29,"Resuelta","Jun 25","Cámara"],[29,"Resuelta","Jun 25","Cámara"],[31,"Resuelta","Jun 25","Fecha/Hora"],[49,"Resuelta","Jun 25","Cámara"],[32,"Resuelta","Jul 25","Fecha/Hora"],[32,"Resuelta","Jul 25","Cámara"],[23,"Resuelta","Jul 25","Fecha/Hora"],[113,"Resuelta","Jul 25","Sin grabación"],[58,"Resuelta","Jul 25","WiFi/DVR"],[28,"Resuelta","Jul 25","Cámara"],[45,"Resuelta","Jul 25","WiFi/DVR"],[56,"Resuelta","Jul 25","WiFi/DVR"],[56,"Resuelta","Jul 25","Otro"],[21,"Resuelta","Jul 25","Cámara"],[68,"Resuelta","Jul 25","Cámara"],[14,"Resuelta","Jul 25","Cámara"],[43,"Resuelta","Jul 25","Cámara"],[115,"Resuelta","Jul 25","WiFi/DVR"],[39,"Resuelta","Jul 25","WiFi/DVR"],[42,"Resuelta","Jul 25","Otro"],[32,"Resuelta","Jul 25","Cámara"],[3,"Resuelta","Jul 25","Fecha/Hora"],[62,"Resuelta","Jul 25","Otro"],[4,"Resuelta","Ago 25","Cámara"],[21,"Resuelta","Ago 25","Cámara"],[59,"Resuelta","Ago 25","Cámara"],[32,"Resuelta","Ago 25","Cámara"],[60,"Resuelta","Ago 25","Fecha/Hora"],[39,"Resuelta","Ago 25","Otro"],[63,"Resuelta","Ago 25","Otro"],[37,"Resuelta","Ago 25","WiFi/DVR"],[2,"Resuelta","Ago 25","Cámara"],[29,"Resuelta","Ago 25","Fecha/Hora"],[31,"Resuelta","Ago 25","Fecha/Hora"],[55,"Resuelta","Ago 25","Cámara"],[56,"Resuelta","Ago 25","Cámara"],[19,"Resuelta","Ago 25","Cámara"],[69,"Resuelta","Ago 25","Fecha/Hora"],[26,"Resuelta","Ago 25","Cámara"],[63,"Resuelta","Sep 25","Cámara"],[34,"Resuelta","Sep 25","Fecha/Hora"],[60,"Resuelta","Sep 25","Fecha/Hora"],[57,"Resuelta","Sep 25","Cámara"],[19,"Resuelta","Sep 25","Cámara"],[67,"Resuelta","Sep 25","Cámara"],[13,"Resuelta","Sep 25","Cámara"],[9,"Resuelta","Sep 25","Cámara"],[108,"Resuelta","Sep 25","Cámara"],[60,"Resuelta","Sep 25","Fecha/Hora"],[70,"Resuelta","Oct 25","Sin grabación"],[32,"Resuelta","Oct 25","Cámara"],[30,"Resuelta","Oct 25","Cámara"],[22,"Resuelta","Oct 25","Cámara"],[68,"Resuelta","Oct 25","Cámara"],[53,"Resuelta","Oct 25","WiFi/DVR"],[103,"Resuelta","Oct 25","Cámara"],[17,"Resuelta","Oct 25","Fecha/Hora"],[19,"Resuelta","Oct 25","Cámara"],[12,"Resuelta","Oct 25","Fecha/Hora"],[71,"Resuelta","Oct 25","Cámara"],[34,"Resuelta","Nov 25","WiFi/DVR"],[45,"Resuelta","Nov 25","Otro"],[69,"Resuelta","Nov 25","Cámara"],[112,"Resuelta","Nov 25","Cámara"],[67,"Resuelta","Nov 25","Cámara"],[66,"Resuelta","Nov 25","Cámara"],[17,"Resuelta","Nov 25","Cámara"],[67,"Resuelta","Nov 25","Cámara"],[1,"Resuelta","Nov 25","Cámara"],[19,"Resuelta","Nov 25","Fecha/Hora"],[12,"Resuelta","Nov 25","Cámara"],[6,"Resuelta","Nov 25","Cámara"],[64,"Resuelta","Nov 25","Otro"],[13,"Resuelta","Nov 25","Fecha/Hora"],[9,"Resuelta","Nov 25","Fecha/Hora"],[10,"Resuelta","Nov 25","Fecha/Hora"],[26,"Resuelta","Nov 25","Fecha/Hora"],[57,"Resuelta","Nov 25","Fecha/Hora"],[54,"Resuelta","Nov 25","Cámara"],[51,"Resuelta","Nov 25","Fecha/Hora"],[4,"Resuelta","Nov 25","WiFi/DVR"],[7,"Resuelta","Nov 25","Cámara"],[23,"Resuelta","Dic 25","Cámara"],[16,"Resuelta","Dic 25","Cámara"],[109,"Resuelta","Dic 25","Cámara"],[105,"Resuelta","Dic 25","Cámara"],[36,"Resuelta","Dic 25","Cámara"],[37,"Resuelta","Dic 25","Cámara"],[1,"Resuelta","Dic 25","Cámara"],[60,"Resuelta","Dic 25","Cámara"],[7,"Resuelta","Dic 25","Cámara"],[29,"Resuelta","Dic 25","Cámara"],[70,"Resuelta","Dic 25","Cámara"],[103,"Pendiente","Dic 25","Cámara"],[110,"Resuelta","Dic 25","Cámara"],[16,"Resuelta","Dic 25","Cámara"],[23,"Resuelta","Dic 25","Cámara"],[28,"Resuelta","Dic 25","Cámara"],[44,"Resuelta","Dic 25","Cámara"],[45,"Resuelta","Dic 25","Cámara"],[71,"Resuelta","Dic 25","Cámara"],[45,"Resuelta","Dic 25","Otro"],[64,"Resuelta","Dic 25","Cámara"],[47,"Resuelta","Ene 26","Otro"],[13,"Resuelta","Ene 26","Cámara"],[59,"Resuelta","Ene 26","Fecha/Hora"],[48,"Resuelta","Ene 26","Sin grabación"],[108,"Resuelta","Ene 26","Cámara"],[55,"Resuelta","Ene 26","Cámara"],[26,"Resuelta","Ene 26","WiFi/DVR"],[111,"Resuelta","Ene 26","Cámara"],[14,"Resuelta","Ene 26","Cámara"],[2,"Resuelta","Ene 26","WiFi/DVR"],[55,"Resuelta","Ene 26","Cámara"],[27,"Resuelta","Ene 26","Cámara"],[38,"Resuelta","Ene 26","Cámara"],[25,"Resuelta","Feb 26","Cámara"],[55,"Resuelta","Feb 26","Cámara"],[19,"Resuelta","Feb 26","Cámara"],[56,"Resuelta","Feb 26","Cámara"],[107,"Resuelta","Feb 26","WiFi/DVR"],[9,"Resuelta","Feb 26","Cámara"],[24,"Pendiente","Feb 26","Cámara"],[26,"Resuelta","Feb 26","WiFi/DVR"],[51,"Resuelta","Feb 26","Cámara"],[60,"Resuelta","Feb 26","Cámara"],[109,"Resuelta","Feb 26","Cámara"],[0,"Pendiente","Feb 26","Otro"],[30,"Resuelta","Feb 26","Cámara"],[70,"Resuelta","Mar 26","Cámara"],[112,"Resuelta","Mar 26","Cámara"],[7,"Resuelta","Mar 26","Sin grabación"],[11,"Resuelta","Mar 26","Cámara"],[14,"Resuelta","Mar 26","Cámara"],[67,"Resuelta","Mar 26","Cámara"],[63,"Resuelta","Mar 26","Cámara"],[64,"Resuelta","Mar 26","Fecha/Hora"],[36,"Resuelta","Mar 26","WiFi/DVR"],[20,"Resuelta","Mar 26","Sin grabación"],[52,"Resuelta","Mar 26","Cámara"],[36,"Resuelta","Mar 26","Cámara"],[10,"Resuelta","Abr 26","Cámara"],[48,"Resuelta","Abr 26","Cámara"],[66,"Resuelta","Abr 26","Fecha/Hora"],[6,"Resuelta","Abr 26","Cámara"],[14,"Resuelta","Abr 26","Cámara"],[63,"Resuelta","Abr 26","Fecha/Hora"],[4,"Resuelta","Abr 26","Cámara"],[56,"Resuelta","Abr 26","Otro"],[46,"Resuelta","Abr 26","Cámara"],[34,"Resuelta","May 26","WiFi/DVR"],[31,"Resuelta","May 26","Cámara"],[46,"Resuelta","May 26","Cámara"],[61,"Resuelta","May 26","Otro"],[43,"Resuelta","May 26","Cámara"],[109,"Resuelta","May 26","WiFi/DVR"],[47,"Resuelta","May 26","Cámara"],[38,"Resuelta","May 26","WiFi/DVR"],[105,"Resuelta","May 26","Sin grabación"],[51,"Resuelta","May 26","Cámara"],[111,"Pendiente","May 26","Fecha/Hora"],[4,"Pendiente","May 26","Cámara"],[3,"Pendiente","Jun 26","Cámara"],[41,"Pendiente","Jun 26","Cámara"]];

const MESES=["Jun 25","Jul 25","Ago 25","Sep 25","Oct 25","Nov 25","Dic 25","Ene 26","Feb 26","Mar 26","Abr 26","May 26","Jun 26"];

// ─── Paleta Iselin ────────────────────────────────────────────────────────────
const P=["#FFAD8A","#FFD08A","#A8D4FF","#A8D8A0","#D4B0FF","#FFB8D0","#8ADDD4","#FFE88A","#C4A0C4","#88C8E8"];
const CLR_PROB={"Cámara":"#FFAD8A","Fecha/Hora":"#A8D4FF","WiFi/DVR":"#D4B0FF","Sin grabación":"#E87070","Otro":"#C8B098"};
const CLR_EST ={"OK":"#5CAF7A","Sin grabaciones":"#E87070","Pendiente":"#E8A030","Sin grab.":"#E87070"};
const CLR_T   ={"Resuelta":"#5CAF7A","En espera":"#E8A030","No resuelta":"#E87070"};
const TB={background:"#FFFFFF",border:"1px solid rgba(220,100,10,.3)",borderRadius:10,padding:"10px 14px",fontFamily:"'JetBrains Mono',monospace",fontSize:12,boxShadow:"0 4px 16px rgba(180,80,0,.1)",color:"#2D1F0F"};

// ─── Helpers ─────────────────────────────────────────────────────────────────
const fmtN = v=>Math.round(v).toLocaleString("es-AR");
const fmtH = h=>h>=24?`${(h/24).toFixed(1)}d`:`${h.toFixed(1)}h`;
const pct  = (a,b)=>b?`${((a/b)*100).toFixed(1)}%`:"—";

// ─── CSS ─────────────────────────────────────────────────────────────────────
const CSS=`
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Nunito:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
:root{
  --bg:#FFF8F0;--sf:#FFFFFF;--sf2:#FFF2E3;--sf3:#FFE8CC;
  --brd:rgba(220,100,10,.14);--ba:rgba(220,100,10,.45);
  --acc:#E86A1A;--acc2:#F08030;--pos:#5CAF7A;--neg:#E06060;--warn:#E8A030;
  --txt:#2D1F0F;--mut:#8A6A50;--dim:#BFA38A;
  --ff:'Nunito',sans-serif;--fm:'JetBrains Mono',monospace;--fd:'Playfair Display',serif;
}
body{background:var(--bg);color:var(--txt);font-family:var(--ff);}
.dash{min-height:100vh;background:var(--bg);
  background-image:radial-gradient(ellipse at 15% 5%,rgba(232,106,26,.09),transparent 45%),
                   radial-gradient(ellipse at 85% 95%,rgba(232,150,50,.06),transparent 45%);}

/* Header */
.hdr{background:var(--sf);border-bottom:3px solid var(--acc);padding:0 28px;display:flex;align-items:stretch;justify-content:space-between;flex-wrap:wrap;gap:12px;}
.hdr-l{display:flex;align-items:center;gap:16px;padding:14px 0;}
.hdr-badge{background:var(--acc);color:white;border-radius:8px;padding:2px 10px;font-size:11px;font-family:var(--fm);font-weight:500;}
.logo{font-family:var(--fd);font-size:26px;font-weight:700;letter-spacing:.5px;color:var(--txt);}
.logo em{color:var(--acc);font-style:normal;}
.hdr-sub{color:var(--mut);font-size:12px;font-family:var(--fm);}
.hdr-r{display:flex;align-items:center;gap:12px;padding:14px 0;}
.hdr-stat{text-align:center;}
.hdr-stat-n{font-family:var(--fm);font-size:16px;font-weight:600;color:var(--acc);}
.hdr-stat-l{font-size:10px;color:var(--mut);text-transform:uppercase;letter-spacing:.8px;}

/* Tabs */
.tabs{background:var(--sf);border-bottom:1px solid var(--brd);padding:0 28px;display:flex;gap:2px;}
.tab{padding:12px 22px;cursor:pointer;font-size:13px;font-weight:600;color:var(--mut);border-bottom:3px solid transparent;margin-bottom:-1px;transition:all .2s;}
.tab.on{color:var(--acc);border-bottom-color:var(--acc);}
.tab:hover:not(.on){color:var(--txt);}

/* Content */
.con{padding:22px 28px;}

/* Filter bar */
.fbar{background:var(--sf);border:1px solid var(--brd);border-radius:14px;padding:12px 20px;margin-bottom:18px;display:flex;align-items:center;gap:24px;flex-wrap:wrap;box-shadow:0 2px 12px rgba(180,80,0,.06);}
.fgroup{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}
.flbl{font-size:10px;font-weight:700;color:var(--mut);letter-spacing:1.2px;text-transform:uppercase;white-space:nowrap;}
.fsep{color:var(--dim);font-size:14px;}
.finfo{font-family:var(--fm);font-size:11px;color:var(--acc);background:var(--sf2);border:1px solid var(--brd);border-radius:20px;padding:2px 10px;white-space:nowrap;font-weight:600;}
select{background:var(--sf2);border:1px solid var(--brd);border-radius:8px;color:var(--txt);padding:6px 12px;font-family:var(--ff);font-size:12px;cursor:pointer;outline:none;transition:all .2s;font-weight:500;}
select:hover,select:focus{border-color:var(--ba);background:var(--sf3);}
.fdiv{width:1px;height:26px;background:var(--brd);}
.ftbtn{background:var(--sf2);border:1px solid var(--brd);border-radius:20px;color:var(--mut);padding:5px 16px;cursor:pointer;font-size:12px;font-family:var(--ff);transition:all .2s;font-weight:600;}
.ftbtn:hover{border-color:var(--ba);color:var(--acc);}
.ftbtn.on-tod{background:rgba(92,175,122,.12);border-color:rgba(92,175,122,.5);color:#3D8A5A;}
.ftbtn.on-mc{background:rgba(168,212,255,.25);border-color:rgba(100,170,230,.5);color:#2060A0;}
.ftbtn.on-ms{background:rgba(212,176,255,.2);border-color:rgba(170,120,230,.5);color:#6030A0;}

/* KPI grid */
.kr{display:grid;grid-template-columns:repeat(6,1fr);gap:12px;margin-bottom:18px;}
@media(max-width:1100px){.kr{grid-template-columns:repeat(3,1fr);}}
@media(max-width:700px){.kr{grid-template-columns:repeat(2,1fr);}}
.kc{background:var(--sf);border:1px solid var(--brd);border-radius:14px;padding:16px 18px;transition:all .25s;box-shadow:0 2px 10px rgba(180,80,0,.05);}
.kc:hover{box-shadow:0 6px 20px rgba(180,80,0,.12);transform:translateY(-2px);border-color:var(--ba);}
.ki{font-size:18px;margin-bottom:8px;}
.kl{font-size:10px;font-weight:700;color:var(--mut);letter-spacing:1px;text-transform:uppercase;margin-bottom:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.kv{font-family:var(--fm);font-size:20px;font-weight:600;}
.ks{font-size:11px;font-family:var(--fm);margin-top:4px;opacity:.65;}

/* Chart cards */
.cg{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;}
@media(max-width:820px){.cg{grid-template-columns:1fr;}}
.cf{grid-column:1/-1;}
.cd{background:var(--sf);border:1px solid var(--brd);border-radius:14px;padding:20px;box-shadow:0 2px 10px rgba(180,80,0,.05);}
.ct{font-family:var(--fd);font-size:16px;font-weight:700;margin-bottom:14px;color:var(--txt);}
.ct-sub{font-family:var(--ff);font-size:11px;color:var(--mut);font-weight:400;margin-left:8px;}

/* Insights row */
.irow{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:16px;}
.ic{background:var(--sf);border:1px solid var(--brd);border-radius:12px;padding:12px 16px;flex:1;min-width:130px;box-shadow:0 2px 8px rgba(180,80,0,.04);}
.il{font-size:10px;font-weight:700;color:var(--mut);letter-spacing:1px;text-transform:uppercase;margin-bottom:4px;}
.iv{font-family:var(--fm);font-size:15px;font-weight:600;color:var(--txt);}
.is{font-size:11px;color:var(--mut);margin-top:2px;}

/* Table */
.tw{background:var(--sf);border:1px solid var(--brd);border-radius:14px;overflow:hidden;margin-bottom:16px;box-shadow:0 2px 10px rgba(180,80,0,.05);}
.ts{overflow-x:auto;}
table{width:100%;border-collapse:collapse;font-size:12.5px;}
th{background:var(--sf2);padding:10px 14px;text-align:left;font-weight:700;font-size:10px;letter-spacing:1.2px;text-transform:uppercase;color:var(--mut);white-space:nowrap;}
td{padding:9px 14px;border-top:1px solid var(--brd);white-space:nowrap;color:var(--txt);}
tr:hover td{background:rgba(232,106,26,.04);}
.tn{font-family:var(--fm);text-align:right;}

/* Module pills */
.pill{display:inline-block;border-radius:6px;padding:2px 9px;font-size:11px;font-family:var(--fm);font-weight:500;}
.pill-ok{background:rgba(92,175,122,.15);color:#3D8A5A;}
.pill-err{background:rgba(220,80,80,.12);color:#B03030;}
.pill-warn{background:rgba(232,160,48,.15);color:#A06010;}
`;

// ─── Tooltip ─────────────────────────────────────────────────────────────────
const Tip=({active,payload,label})=>{
  if(!active||!payload?.length) return null;
  return <div style={TB}><div style={{color:"#8A6A50",marginBottom:5,fontSize:11}}>{label}</div>{payload.map((p,i)=><div key={i} style={{color:p.color,marginBottom:2}}>{p.name}: {typeof p.value==="number"?fmtN(p.value):p.value}</div>)}</div>;
};

// ─── Dashboard ───────────────────────────────────────────────────────────────
export default function IselinPanel() {
  const [tab,setTab] = useState("panel");
  const [from,setFrom] = useState(0);
  const [to,setTo]     = useState(MESES.length-1);
  const [op,setOp]     = useState("all"); // for tickets only

  const mSet  = useMemo(()=>new Set(MESES.slice(from,to+1)),[from,to]);
  const mList = MESES.slice(from,to+1);

  // Filtered datasets
  const tFilt = useMemo(()=>T.filter(r=>mSet.has(r[4])&&(op==="all"||r[3]===op)),[mSet,op]);
  const dFilt = useMemo(()=>DESC.filter(r=>mSet.has(r[6])),[mSet]);
  const mFilt = useMemo(()=>MANT.filter(r=>mSet.has(r[2])),[mSet]);

  // ── Panel KPIs ──────────────────────────────────────────────────────────────
  const tRes  = tFilt.filter(r=>r[0]==="Resuelta").length;
  const dOK   = dFilt.filter(r=>r[1]==="OK").length;
  const dSG   = dFilt.filter(r=>r[1]==="Sin grabaciones").length;
  const mRes  = mFilt.filter(r=>r[1]==="Resuelta").length;
  const mPend = mFilt.filter(r=>r[1]==="Pendiente").length;

  // ── Combined monthly ────────────────────────────────────────────────────────
  const panelMes = useMemo(()=>mList.map(m=>({
    mes:m,
    Tickets:   T.filter(r=>r[4]===m&&(op==="all"||r[3]===op)).length,
    Descargas: DESC.filter(r=>r[6]===m).length,
    DVR:       MANT.filter(r=>r[2]===m).length,
  })),[mList,op]);

  // ── Tickets ─────────────────────────────────────────────────────────────────
  const tMes = useMemo(()=>mList.map(m=>{
    const rows=tFilt.filter(r=>r[4]===m);
    return {mes:m,Resuelta:rows.filter(r=>r[0]==="Resuelta").length,"En espera":rows.filter(r=>r[0]==="En espera").length,"No resuelta":rows.filter(r=>r[0]==="No resuelta").length};
  }),[tFilt,mList]);

  const tSec = useMemo(()=>{
    const a={};
    tFilt.forEach(r=>{a[r[1]]=(a[r[1]]||0)+1;});
    return Object.entries(a).sort((x,y)=>y[1]-x[1]).slice(0,8).map(([s,n])=>({sector:s.slice(0,18),tickets:n}));
  },[tFilt]);

  const tCat = useMemo(()=>{
    const a={};
    tFilt.forEach(r=>{const c=r[2]==="Sin cat."?"Sin cat.":r[2].slice(0,22);a[c]=(a[c]||0)+1;});
    return Object.entries(a).sort((x,y)=>y[1]-x[1]).slice(0,7).map(([c,n])=>({cat:c,n}));
  },[tFilt]);

  const tOpMes = useMemo(()=>mList.map(m=>{
    const rows=T.filter(r=>r[4]===m&&mSet.has(r[4]));
    return {mes:m,"M. Clerici":rows.filter(r=>r[3]==="Martin Clerici").length,"M. Sambrano":rows.filter(r=>r[3]==="Matias Sambrano").length};
  }),[mList,mSet]);

  const tH = useMemo(()=>{
    const hs=tFilt.filter(r=>r[0]==="Resuelta"&&r[5]!==null).map(r=>r[5]);
    return hs.length?hs.reduce((a,b)=>a+b)/hs.length:0;
  },[tFilt]);

  // ── Descargas ───────────────────────────────────────────────────────────────
  const dMes = useMemo(()=>mList.map(m=>{
    const rows=dFilt.filter(r=>r[6]===m);
    return {mes:m,OK:rows.filter(r=>r[1]==="OK").length,"Sin grab.":rows.filter(r=>r[1]==="Sin grabaciones").length,Pendiente:rows.filter(r=>r[1]==="Pendiente").length};
  }),[dFilt,mList]);

  const dUser = useMemo(()=>{
    const a={};
    dFilt.filter(r=>r[2]!=="Sin usuario").forEach(r=>{a[r[2]]=(a[r[2]]||0)+1;});
    return Object.entries(a).sort((x,y)=>y[1]-x[1]).slice(0,8).map(([u,n])=>({u:u.split(" ")[0],n}));
  },[dFilt]);

  const dCam = useMemo(()=>{
    const a={};
    dFilt.forEach(r=>{const c=r[4]==="Sin especificar"?"Edilicia":r[4];a[c]=(a[c]||0)+1;});
    return Object.entries(a).sort((x,y)=>y[1]-x[1]).slice(0,6).map(([c,n])=>({cam:c,n}));
  },[dFilt]);

  const dAvg = useMemo(()=>{
    const hs=dFilt.filter(r=>r[5]!==null).map(r=>r[5]);
    return hs.length?hs.reduce((a,b)=>a+b)/hs.length:0;
  },[dFilt]);

  // ── DVR Mantenimiento ────────────────────────────────────────────────────────
  const dvMes = useMemo(()=>mList.map(m=>{
    const rows=mFilt.filter(r=>r[2]===m);
    const obj={mes:m};
    Object.keys(CLR_PROB).forEach(p=>{obj[p]=rows.filter(r=>r[3]===p).length;});
    return obj;
  }),[mFilt,mList]);

  const dvTop = useMemo(()=>{
    const a={};
    mFilt.forEach(r=>{const k=String(r[0]);a[k]=(a[k]||0)+1;});
    return Object.entries(a).sort((x,y)=>y[1]-x[1]).slice(0,10).map(([i,n])=>({i:`Int. ${i}`,n}));
  },[mFilt]);

  const dvProb = useMemo(()=>{
    const a={};
    mFilt.forEach(r=>{a[r[3]]=(a[r[3]]||0)+1;});
    return Object.entries(a).map(([name,value])=>({name,value}));
  },[mFilt]);

  // ── Cross: internos combinados ───────────────────────────────────────────────
  const crossTop = useMemo(()=>{
    const m={},d={};
    mFilt.forEach(r=>{const k=String(r[0]);m[k]=(m[k]||0)+1;});
    dFilt.filter(r=>r[0]!=="?").forEach(r=>{d[r[0]]=(d[r[0]]||0)+1;});
    const keys=new Set([...Object.keys(m),...Object.keys(d)]);
    return [...keys].map(k=>({i:`Int. ${k}`,mant:m[k]||0,desc:d[k]||0,total:(m[k]||0)+(d[k]||0)}))
      .sort((a,b)=>b.total-a.total).slice(0,12);
  },[mFilt,dFilt]);

  // ── Estilos de ejes (para fondo claro) ────────────────────────────────────
  const axX  = {stroke:"#D4B898",tick:{fontSize:10,fill:"#8A6A50"}};
  const axXr = {stroke:"#D4B898",tick:{fontSize:10,fill:"#8A6A50"},angle:-35,textAnchor:"end",interval:0};
  const axY  = {stroke:"#D4B898",tick:{fontSize:10,fill:"#8A6A50"},width:40};
  const axYW = {stroke:"#D4B898",tick:{fontSize:10,fill:"#8A6A50"},width:130};
  const gr   = {strokeDasharray:"3 3",stroke:"rgba(200,140,80,.2)"};
  const lgnd = {wrapperStyle:{fontSize:12,color:"#8A6A50",paddingTop:4}};

  const FilterBar = ()=>(
    <div className="fbar">
      <div className="fgroup">
        <span className="flbl">Período</span>
        <select value={from} onChange={e=>{const v=+e.target.value;setFrom(v);if(v>to)setTo(v);}}>
          {MESES.map((m,i)=><option key={i} value={i}>{m}</option>)}
        </select>
        <span className="fsep">→</span>
        <select value={to} onChange={e=>{const v=+e.target.value;setTo(v);if(v<from)setFrom(v);}}>
          {MESES.map((m,i)=><option key={i} value={i}>{m}</option>)}
        </select>
        <span className="finfo">{to-from+1} {to-from===0?"mes":"meses"}</span>
      </div>
      {(tab==="tickets"||tab==="panel")&&<>
        <div className="fdiv"/>
        <div className="fgroup">
          <span className="flbl">Operador</span>
          {[["all","Todos","on-tod"],["Martin Clerici","M. Clerici","on-mc"],["Matias Sambrano","M. Sambrano","on-ms"]].map(([v,l,cls])=>(
            <button key={v} className={`ftbtn ${op===v?cls:""}`} onClick={()=>setOp(v)}>{l}</button>
          ))}
        </div>
      </>}
    </div>
  );

  // ── RENDER ────────────────────────────────────────────────────────────────
  return (
    <>
      <style>{CSS}</style>
      <div className="dash">

        {/* Header */}
        <div className="hdr">
          <div className="hdr-l">
            <div>
              <div className="logo">ISELIN <em>·</em> Panel Operativo</div>
              <div className="hdr-sub">Soporte · Cámaras · DVR — Jun 2025–Jun 2026</div>
            </div>
          </div>
          <div className="hdr-r">
            {[
              {n:fmtN(T.length),l:"Tickets"},
              {n:fmtN(DESC.length),l:"Descargas"},
              {n:fmtN(MANT.length),l:"Mant. DVR"},
            ].map((s,i)=>(
              <div key={i} className="hdr-stat">
                <div className="hdr-stat-n">{s.n}</div>
                <div className="hdr-stat-l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs">
          {[["panel","◈ Panel"],["tickets","◇ Soporte"],["camaras","◆ Cámaras"],["dvr","▣ DVR"]].map(([id,lbl])=>(
            <div key={id} className={`tab ${tab===id?"on":""}`} onClick={()=>setTab(id)}>{lbl}</div>
          ))}
        </div>

        <div className="con">
          <FilterBar/>

          {/* ══ PANEL GENERAL ═════════════════════════════════════════════ */}
          {tab==="panel"&&<>
            <div className="kr">
              {[
                {l:"Tickets soporte",   v:fmtN(tFilt.length), s:`${pct(tRes,tFilt.length)} resueltos`,  ic:"◇", clr:"#E86A1A"},
                {l:"Resueltos",         v:fmtN(tRes),          s:`${fmtN(tFilt.length-tRes)} pendientes`,ic:"✓", clr:"#5CAF7A"},
                {l:"Descargas cámara",  v:fmtN(dFilt.length), s:`${pct(dOK,dFilt.length)} exitosas`,   ic:"◆", clr:"#88B8E0"},
                {l:"Sin grabaciones",   v:fmtN(dSG),           s:`${pct(dSG,dFilt.length)} del total`,  ic:"!", clr:dSG>0?"#E06060":"#5CAF7A"},
                {l:"Mant. DVR",         v:fmtN(mFilt.length), s:`${pct(mRes,mFilt.length)} resueltos`,  ic:"▣", clr:"#C09050"},
                {l:"DVR pendientes",    v:fmtN(mPend),         s:"sin resolver",                        ic:"⚠", clr:mPend>0?"#E8A030":"#5CAF7A"},
              ].map((k,i)=>(
                <div key={i} className="kc" style={{borderTop:`3px solid ${k.clr}`}}>
                  <div className="ki" style={{color:k.clr}}>{k.ic}</div>
                  <div className="kl">{k.l}</div>
                  <div className="kv" style={{color:k.clr}}>{k.v}</div>
                  <div className="ks">{k.s}</div>
                </div>
              ))}
            </div>

            <div className="cg">
              <div className="cd cf">
                <div className="ct">Actividad mensual — todos los módulos</div>
                <ResponsiveContainer width="100%" height={250}>
                  <ComposedChart data={panelMes} margin={{top:5,right:50,left:8,bottom:40}}>
                    <CartesianGrid {...gr}/><XAxis dataKey="mes" {...axX} {...axXr}/>
                    <YAxis yAxisId="l" {...axY}/>
                    <YAxis yAxisId="r" orientation="right" stroke="#D4B898" tick={{fontSize:10,fill:"#8A6A50"}} width={40}/>
                    <Tooltip content={<Tip/>}/><Legend {...lgnd}/>
                    <Bar yAxisId="l" dataKey="Tickets"   fill="#FFAD8A" fillOpacity={0.85} radius={[3,3,0,0]}/>
                    <Bar yAxisId="l" dataKey="Descargas" fill="#A8D4FF" fillOpacity={0.85} radius={[3,3,0,0]}/>
                    <Line yAxisId="r" type="monotone" dataKey="DVR" stroke="#C09050" strokeWidth={2.5} dot={{fill:"#C09050",r:3}}/>
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
              <div className="cd">
                <div className="ct">Estado soporte IT</div>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={[{name:"Resuelta",value:tRes},{name:"En espera",value:tFilt.filter(r=>r[0]==="En espera").length},{name:"No resuelta",value:tFilt.filter(r=>r[0]==="No resuelta").length}]}
                      dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={78} innerRadius={34}
                      label={({name,percent})=>`${name.split(" ")[0]} ${(percent*100).toFixed(0)}%`} fontSize={10}>
                      {["#5CAF7A","#E8A030","#E06060"].map((c,i)=><Cell key={i} fill={c}/>)}
                    </Pie>
                    <Tooltip contentStyle={TB}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="cd">
                <div className="ct">Estado descargas</div>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={[{name:"OK",value:dOK},{name:"Sin grab.",value:dSG},{name:"Pendiente",value:dFilt.filter(r=>r[1]==="Pendiente").length}]}
                      dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={78} innerRadius={34}
                      label={({name,percent})=>`${name} ${(percent*100).toFixed(0)}%`} fontSize={10}>
                      {["#5CAF7A","#E06060","#E8A030"].map((c,i)=><Cell key={i} fill={c}/>)}
                    </Pie>
                    <Tooltip contentStyle={TB}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="cd cf">
                <div className="ct">Internos con más actividad <span className="ct-sub">mantenimiento + descargas</span></div>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={crossTop} margin={{top:5,right:16,left:8,bottom:48}}>
                    <CartesianGrid {...gr}/><XAxis dataKey="i" {...axX} {...axXr}/><YAxis {...axY}/>
                    <Tooltip content={<Tip/>}/><Legend {...lgnd}/>
                    <Bar dataKey="mant" name="Mantenimiento" stackId="a" fill="#FFAD8A" fillOpacity={0.85} radius={[0,0,0,0]}/>
                    <Bar dataKey="desc" name="Descarga"      stackId="a" fill="#A8D4FF" fillOpacity={0.85} radius={[3,3,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>}

          {/* ══ TICKETS SOPORTE ══════════════════════════════════════════ */}
          {tab==="tickets"&&<>
            <div className="kr" style={{gridTemplateColumns:"repeat(4,1fr)"}}>
              {[
                {l:"Total tickets",  v:fmtN(tFilt.length), s:`${to-from+1} meses`, ic:"◇", clr:"#E86A1A"},
                {l:"Resueltos",      v:fmtN(tRes),          s:pct(tRes,tFilt.length), ic:"✓", clr:"#5CAF7A"},
                {l:"Pendientes",     v:fmtN(tFilt.length-tRes), s:"en espera/no resueltos", ic:"!", clr:"#E8A030"},
                {l:"Tiempo promedio",v:tH>0?fmtH(tH):"—", s:"resolución", ic:"⏱", clr:"#88A8D0"},
              ].map((k,i)=>(
                <div key={i} className="kc" style={{borderTop:`3px solid ${k.clr}`}}>
                  <div className="ki" style={{color:k.clr}}>{k.ic}</div>
                  <div className="kl">{k.l}</div>
                  <div className="kv" style={{color:k.clr}}>{k.v}</div>
                  <div className="ks">{k.s}</div>
                </div>
              ))}
            </div>
            <div className="cg">
              <div className="cd cf">
                <div className="ct">Tickets por mes y estado</div>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={tMes} margin={{top:5,right:16,left:8,bottom:40}}>
                    <CartesianGrid {...gr}/><XAxis dataKey="mes" {...axX} {...axXr}/><YAxis {...axY}/>
                    <Tooltip content={<Tip/>}/><Legend {...lgnd}/>
                    <Bar dataKey="Resuelta"    stackId="a" fill="#5CAF7A" fillOpacity={0.85} radius={[0,0,0,0]}/>
                    <Bar dataKey="En espera"   stackId="a" fill="#E8A030" fillOpacity={0.85} radius={[0,0,0,0]}/>
                    <Bar dataKey="No resuelta" stackId="a" fill="#E06060" fillOpacity={0.85} radius={[3,3,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="cd">
                <div className="ct">Tickets por sector</div>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={tSec} layout="vertical" margin={{top:5,right:30,left:8,bottom:5}}>
                    <CartesianGrid {...gr}/><XAxis type="number" {...axX}/><YAxis type="category" dataKey="sector" width={130} tick={{fontSize:10,fill:"#8A6A50"}} stroke="#D4B898"/>
                    <Tooltip contentStyle={TB} formatter={v=>[fmtN(v),"Tickets"]}/>
                    <Bar dataKey="tickets" radius={[0,4,4,0]}>{tSec.map((_,i)=><Cell key={i} fill={P[i%P.length]}/>)}</Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="cd">
                <div className="ct">Categorías</div>
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie data={tCat} dataKey="n" nameKey="cat" cx="50%" cy="50%" outerRadius={85} innerRadius={36}
                      label={({cat,percent})=>`${cat.slice(0,14)} ${(percent*100).toFixed(0)}%`} fontSize={9}>
                      {tCat.map((_,i)=><Cell key={i} fill={P[i%P.length]}/>)}
                    </Pie>
                    <Tooltip contentStyle={TB}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="cd">
                <div className="ct">Operadores por mes</div>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={tOpMes} margin={{top:5,right:16,left:8,bottom:40}}>
                    <CartesianGrid {...gr}/><XAxis dataKey="mes" {...axX} {...axXr}/><YAxis {...axY}/>
                    <Tooltip content={<Tip/>}/><Legend {...lgnd}/>
                    <Bar dataKey="M. Clerici"  stackId="a" fill="#A8D4FF" fillOpacity={0.85} radius={[0,0,0,0]}/>
                    <Bar dataKey="M. Sambrano" stackId="a" fill="#D4B0FF" fillOpacity={0.85} radius={[3,3,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>}

          {/* ══ CÁMARAS (DESCARGAS) ══════════════════════════════════════ */}
          {tab==="camaras"&&<>
            <div className="kr" style={{gridTemplateColumns:"repeat(4,1fr)"}}>
              {[
                {l:"Total descargas",   v:fmtN(dFilt.length), s:`${to-from+1} meses`, ic:"◆", clr:"#88B8E0"},
                {l:"Exitosas (OK)",     v:fmtN(dOK),           s:pct(dOK,dFilt.length), ic:"✓", clr:"#5CAF7A"},
                {l:"Sin grabaciones",   v:fmtN(dSG),           s:pct(dSG,dFilt.length), ic:"!", clr:dSG>0?"#E06060":"#5CAF7A"},
                {l:"Duración promedio", v:dAvg>0?fmtH(dAvg):"—",s:"por descarga",       ic:"⏱", clr:"#C09050"},
              ].map((k,i)=>(
                <div key={i} className="kc" style={{borderTop:`3px solid ${k.clr}`}}>
                  <div className="ki" style={{color:k.clr}}>{k.ic}</div>
                  <div className="kl">{k.l}</div>
                  <div className="kv" style={{color:k.clr}}>{k.v}</div>
                  <div className="ks">{k.s}</div>
                </div>
              ))}
            </div>
            <div className="cg">
              <div className="cd cf">
                <div className="ct">Descargas por mes y resultado</div>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={dMes} margin={{top:5,right:16,left:8,bottom:40}}>
                    <CartesianGrid {...gr}/><XAxis dataKey="mes" {...axX} {...axXr}/><YAxis {...axY}/>
                    <Tooltip content={<Tip/>}/><Legend {...lgnd}/>
                    <Bar dataKey="OK"        stackId="a" fill="#5CAF7A" fillOpacity={0.82} radius={[0,0,0,0]}/>
                    <Bar dataKey="Sin grab." stackId="a" fill="#E06060" fillOpacity={0.82} radius={[0,0,0,0]}/>
                    <Bar dataKey="Pendiente" stackId="a" fill="#E8A030" fillOpacity={0.82} radius={[3,3,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="cd">
                <div className="ct">Solicitudes por usuario</div>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={dUser} layout="vertical" margin={{top:5,right:30,left:8,bottom:5}}>
                    <CartesianGrid {...gr}/><XAxis type="number" {...axX}/><YAxis type="category" dataKey="u" width={90} tick={{fontSize:10,fill:"#8A6A50"}} stroke="#D4B898"/>
                    <Tooltip contentStyle={TB} formatter={v=>[fmtN(v),"Descargas"]}/>
                    <Bar dataKey="n" radius={[0,4,4,0]}>{dUser.map((_,i)=><Cell key={i} fill={P[i%P.length]}/>)}</Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="cd">
                <div className="ct">Tipo de cámara solicitada</div>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={dCam} layout="vertical" margin={{top:5,right:30,left:8,bottom:5}}>
                    <CartesianGrid {...gr}/><XAxis type="number" {...axX}/><YAxis type="category" dataKey="cam" width={130} tick={{fontSize:10,fill:"#8A6A50"}} stroke="#D4B898"/>
                    <Tooltip contentStyle={TB} formatter={v=>[fmtN(v),"Solicitudes"]}/>
                    <Bar dataKey="n" fill="#A8D4FF" fillOpacity={0.85} radius={[0,4,4,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="cd">
                <div className="ct">Internos con más descargas</div>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={crossTop.slice(0,10)} layout="vertical" margin={{top:5,right:30,left:8,bottom:5}}>
                    <CartesianGrid {...gr}/><XAxis type="number" {...axX}/><YAxis type="category" dataKey="i" width={70} tick={{fontSize:10,fill:"#8A6A50"}} stroke="#D4B898"/>
                    <Tooltip contentStyle={TB} formatter={v=>[fmtN(v),"Descargas"]}/>
                    <Bar dataKey="desc" radius={[0,4,4,0]}>{crossTop.slice(0,10).map((_,i)=><Cell key={i} fill={P[i%P.length]}/>)}</Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>}

          {/* ══ DVR MANTENIMIENTO ════════════════════════════════════════ */}
          {tab==="dvr"&&<>
            <div className="kr" style={{gridTemplateColumns:"repeat(4,1fr)"}}>
              {[
                {l:"Mantenimientos", v:fmtN(mFilt.length), s:`${to-from+1} meses`, ic:"▣", clr:"#C09050"},
                {l:"Resueltos",      v:fmtN(mRes),          s:pct(mRes,mFilt.length), ic:"✓", clr:"#5CAF7A"},
                {l:"Pendientes",     v:fmtN(mPend),          s:"sin resolver", ic:"!", clr:mPend>0?"#E8A030":"#5CAF7A"},
                {l:"Falla + común",  v:dvProb.length?[...dvProb].sort((a,b)=>b.value-a.value)[0]?.name:"—",s:"tipo predominante",ic:"📌",clr:"#FFAD8A"},
              ].map((k,i)=>(
                <div key={i} className="kc" style={{borderTop:`3px solid ${k.clr}`}}>
                  <div className="ki" style={{color:k.clr}}>{k.ic}</div>
                  <div className="kl">{k.l}</div>
                  <div className="kv" style={{color:k.clr,fontSize:i===3?"14px":"20px"}}>{k.v}</div>
                  <div className="ks">{k.s}</div>
                </div>
              ))}
            </div>
            <div className="cg">
              <div className="cd cf">
                <div className="ct">Mantenimientos por mes y tipo de falla</div>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={dvMes} margin={{top:5,right:16,left:8,bottom:40}}>
                    <CartesianGrid {...gr}/><XAxis dataKey="mes" {...axX} {...axXr}/><YAxis {...axY}/>
                    <Tooltip content={<Tip/>}/><Legend {...lgnd}/>
                    {Object.entries(CLR_PROB).map(([prob,clr])=>(
                      <Bar key={prob} dataKey={prob} stackId="a" fill={clr} fillOpacity={0.85}
                        radius={prob==="Otro"?[3,3,0,0]:[0,0,0,0]}/>
                    ))}
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="cd">
                <div className="ct">Distribución de fallas</div>
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie data={dvProb} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={85} innerRadius={36}
                      label={({name,percent})=>`${name} ${(percent*100).toFixed(0)}%`} fontSize={10}>
                      {dvProb.map(d=><Cell key={d.name} fill={CLR_PROB[d.name]||"#C8B098"}/>)}
                    </Pie>
                    <Tooltip contentStyle={TB}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="cd">
                <div className="ct">Internos con más mantenimientos</div>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={dvTop} layout="vertical" margin={{top:5,right:30,left:8,bottom:5}}>
                    <CartesianGrid {...gr}/><XAxis type="number" {...axX}/><YAxis type="category" dataKey="i" width={70} tick={{fontSize:10,fill:"#8A6A50"}} stroke="#D4B898"/>
                    <Tooltip contentStyle={TB} formatter={v=>[fmtN(v),"Mantenimientos"]}/>
                    <Bar dataKey="n" radius={[0,4,4,0]}>{dvTop.map((_,i)=><Cell key={i} fill={P[i%P.length]}/>)}</Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="cd">
                <div className="ct">Estado de mantenimientos</div>
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie data={[{name:"Resuelta",value:mRes},{name:"Pendiente",value:mPend}]}
                      dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={85} innerRadius={36}
                      label={({name,percent})=>`${name} ${(percent*100).toFixed(0)}%`} fontSize={11}>
                      {["#5CAF7A","#E8A030"].map((c,i)=><Cell key={i} fill={c}/>)}
                    </Pie>
                    <Tooltip contentStyle={TB}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>}

        </div>
      </div>
    </>
  );
}
