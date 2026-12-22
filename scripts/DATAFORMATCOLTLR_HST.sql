create table DATAFORMATCOLTLR_HST
(
DFC_CRMCODE    varchar2(20),    -- CRM Code
DFC_FORMATCODE  varchar2(40),     -- Format Code
DFC_BASECOLNAME  varchar2(32),     -- base column name
DFC_BASECOLTITLE  varchar2(200),     -- base column title
DFC_CRMCOLHDORNO  varchar2(50),     -- base column head or number
DFC_DATATYPE  varchar2(1),     -- data type C - char / N - number / I - integer / D - date 
DFC_WIDTH  number,     -- width 
DFC_PARTOFPK  varchar2(1),     -- part of primary key Y / N  
DFC_ENTRYITEM  varchar2(2),     -- Entry item TI - text item / TA - text area / LI - list item / CB - check box 
DFC_DISPSEQ  number,     -- display sequence 
DFC_MINWIDTH  number,     -- minium width 
DFC_MAXWIDTH  number,     -- maximum width 
DFC_MINVAL  varchar2(100),     -- minimum value 
DFC_MAXVAL  varchar2(100),     -- maximum value 
DFC_BLNKALW  varchar2(1),     -- blank allowed Y / N
DFC_ISACODEFLD  varchar2(1),     -- is a code field Y / N  
DFC_ALWNEWVAL  varchar2(1),     --  allow new value Y / N  
DFC_ALWUPDVAL  varchar2(1),     --  allow Updation in value Y / N  
DFC_NUMVALTYPE varchar2(1),     --  allow Updation in value Y / N
DFC_CASE  varchar2(2),     --  UP - Upper / LW - lower / IC - Init Cap / ST - sentence  
DFC_OTHVALREF  varchar2(100),     --  ohter value reference  
DFC_LOVTABLE  varchar2(32),     --  lov table  
DFC_LOVCOL1  varchar2(32),     --  lov column 1  
DFC_LOVCOL2  varchar2(32),     --  lov column 2  
DFC_LOVCOL1NM  varchar2(50),     --  lov column 1 name  
DFC_LOVCOL2NM  varchar2(50),     --  lov column 2 name  
DFC_VALFROM  varchar2(1),     --  value from T - table / L - list below  
DFC_TABLE  varchar2(32),     --  table name  
DFC_VALCOL  varchar2(32),     --  value column  
DFC_DISPCOL  varchar2(32),     --  display column  
DFC_ENTBY        varchar2(20),    -- entry by
DFC_ENTDT        date,              -- entry date
DFC_AUTHBY        varchar2(20),      -- auth by
DFC_AUTHDT        date,              -- entry date
DFC_LSTUPDSEQ    number -- last updated sequence
)
