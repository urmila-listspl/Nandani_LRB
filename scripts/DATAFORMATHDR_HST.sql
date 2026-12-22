create table DATAFORMATHDR_HST
(
DFH_FORMATTYPE varchar2(4) , -- data format type (Base Data Format,CRM Format to import)
DFH_CRMCODE    varchar2(20) ,    --  CRM Code
DFH_FORMATCODE  varchar2(40) ,    --  Format Code
DFH_FORMATNAME  varchar2(200) ,     --  Format Name
DFH_DBSTBLNAME varchar2(32) , --  database table name
DFH_ENTFORMREQ varchar2(1)  , --  Entry from required
DFH_ALWINS       varchar2(1)    ,--  Allow insert
DFH_ALWUPD       varchar2(1)    ,--  Allow update
DFH_ALWDEL       varchar2(1)    ,--  Allow delete
DFH_DELRULE       varchar2(1000), --  Deletetion Rules eg. select count(0) from dual     
DFH_DEFFILENAME    varchar2(500) ,--  Defalut file name
DFH_BLNKROWSTOP    number,    --  number of blank rows in CRM data file 
DFH_BLNKCOLLEFT    number, --  number of blank columns in CRM data file 
DFH_MATCHDATA    varchar2(2), --  match data with CH - Column Heading / CN - columnNumber 
DFH_DEFCOLHDRNO    number,    --  default column header rownumber
DFH_DEFIMPFRQ    varchar2(1),    --  default Import Frequency D-Daily / M-Monthly / W-weekly 
DFH_DEFIMPTIME    varchar2(3),    --  default Import time WDE - with day end / WDB - with day begin / SPT - specific time
DFH_DEFIMPSPTIME    varchar2(10), --  default Import spcific time
DFH_EDITAFTTIME    varchar2(1),    --  edit after time Y/N
DFH_EDITAFTIMP    varchar2(1),    --  edit after time Y/N
DFH_ENTBY        varchar2(20),    --  entry by
DFH_ENTDT        date ,             --  entry date
DFH_AUTHBY        varchar2(20),      --  auth by
DFH_AUTHDT        date  ,            --  entry date
DFH_LSTUPDSEQ    number --  last updated sequence
)
