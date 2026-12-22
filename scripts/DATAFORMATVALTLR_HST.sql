create table DATAFORMATVALTLR_HST
( 
DFV_CRMCODE    varchar2(20),	-- CRM Code
DFV_FORMATCODE  varchar2(40), 	-- Format Code
DFV_BASECOLNAME  varchar2(32), 	-- base column name
DFV_VALUE  varchar2(50), 	--  value   
DFV_TITLE  varchar2(100), 	--  title   
DFV_ENTBY		varchar2(20),	-- entry by
DFV_ENTDT		date,  			-- entry date
DFV_AUTHBY		varchar2(20),  	-- auth by
DFV_AUTHDT		date,  			-- entry date
DFV_LSTUPDSEQ	number -- last updated sequence
)
