SELECT pdh_custcd,pdh_prodcd,pdh_financer,pdh_insurer,pdh_dlrdisc, pdh_othchgadd, pdct_condition, pdct_satisfies FROM psaldshbhdr,psaldshbcondtlr
WHERE psaldshbcondtlr.pdct_id=psaldshbhdr.pdh_id
and  pdh_id=%ivh_psaldshbid;

SELECT pdct_condition, pdct_satisfies FROM psaldshbcondtlr
WHERE pdct_id=%pdh_id;

SELECT pdh_custcd,pdh_prodcd,pdh_financer,pdh_insurer,pdh_dlrdisc, pdh_othchgadd FROM psaldshbhdr
WHERE pdh_id='2014_01';



CREATE OR REPLACE FUNCTION CRM.df_get_custname(m_custcode IN VARCHAR2) RETURN VARCHAR2 IS
m_custname VARCHAR2(200);

BEGIN
  select cum_custname into m_custname from custmst where cum_custcode=m_custcode;
   RETURN (m_custname);
END;
/

CREATE OR REPLACE FUNCTION CRM.df_get_prodname(m_prodcode IN VARCHAR2) RETURN VARCHAR2 IS
m_prodname VARCHAR2(200);

BEGIN
  select prm_modelname into m_prodname from productmstr where prm_modelcode=m_prodcode;
   RETURN (m_prodname);
END;
/

CREATE OR REPLACE FUNCTION CRM.df_get_financername(m_financer IN VARCHAR2) RETURN VARCHAR2 IS
m_financername VARCHAR2(200);

BEGIN
  select FIN_NAME into m_financername from FINANCE_COMPANIES where FIN_CODE=m_financer;
   RETURN (m_financername);
END;
/

CREATE OR REPLACE FUNCTION CRM.df_get_insurername(m_insurer IN VARCHAR2) RETURN VARCHAR2 IS
m_insurername VARCHAR2(200);

BEGIN
  select INS_NAME into m_insurername from INSURANCE_AGENCIES where INS_CODE=m_insurer;
   RETURN (m_insurername);
END;
/

CREATE OR REPLACE FUNCTION CRM.df_get_salesman(m_salesman IN VARCHAR2) RETURN VARCHAR2 IS
m_salesmanname VARCHAR2(200);

BEGIN
   select SLM_SALESMANNM into m_salesmanname from salesmanmst where SLM_SALESMANCD=m_salesman;
   RETURN (m_salesmanname);
END;
/

CREATE OR REPLACE FUNCTION CRM.df_get_color(m_colorcode IN VARCHAR2) RETURN VARCHAR2 IS
m_color VARCHAR2(200);

BEGIN
  select clm_colornm into m_color from colormst where clm_colorcd=m_colorcode;
   RETURN (m_color);
END;
/

