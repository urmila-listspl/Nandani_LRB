select YYYY.nextval yyseq,INVOICE_SEQ.nextval invseq from dual;

select YYYY.nextval yyseq,INVOICE_SEQ.cval invseq from dual;

select AA.NEXTVAL from dual;

drop sequence INVOICE_SEQ;

CREATE SEQUENCE INVOICE_SEQ
                MINVALUE 0
                MAXVALUE 999999
                START WITH 0
                INCREMENT BY 1;
                
                
drop sequence DELCHLN_SEQ;
              
CREATE SEQUENCE DELCHLN_SEQ
                MINVALUE 0
                MAXVALUE 999999
                START WITH 0
                INCREMENT BY 1;
   
CREATE SEQUENCE PROC_SEQ
                MINVALUE 0
                MAXVALUE 999999
                START WITH 0
                INCREMENT BY 1; 
                            
select df_get_seqno('YYYY') yy,DELCHLN_SEQ.NEXTVAL yyseq from dual

CREATE TABLE QUOTATION_CALC
(
    QOC_ID          NUMBER,
    QOC_SRNO        NUMBER,
    QOC_FIELD       VARCHAR2(100),
    QOC_TITLE       VARCHAR2(100),
    QOC_CALCVAL     NUMBER
)

CREATE OR REPLACE PROCEDURE QUOT_CALC(qid NUMBER, changedSrNo NUMBER, changedValue NUMBER)
IS
BEGIN

INSERT INTO QUOTATION_CALC VALUES(qid,changedSrNo,changedValue)
END;

CREATE SEQUENCE PRESALESDASH_SEQ
                MINVALUE 0
                MAXVALUE 999999
                START WITH 0
                INCREMENT BY 1;
                
                

