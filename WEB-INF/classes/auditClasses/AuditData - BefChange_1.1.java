package auditClasses;

import java.sql.*;
import java.util.*;

public class AuditData
{

 //  public static void execute_head_proc(Connection audconn,Connection bnkconn,String hdorpar,String audhead,AudBatchData objBatch,Hashtable headObjPair,Hashtable keypair,Hashtable condPairList) throws Exception
    public static int execute_head_proc(Connection audconn,Connection bnkconn,String hdorpar,String audhead,String batchcd,AudBatchData objBatch,Hashtable headObjPair,Hashtable keypair,Hashtable condPairList,String hddatastr)
     {
	  //System.out.println("2 IN EXEC PROC....." +audhead);
	  AudHeadData Obj=new AudHeadData();
	  String adt_batchcd, adt_audithead, adt_hradrowno, adt_parameter, adt_pararowno, adt_autoormanual;
      String adt_type;
	  String [] adt_avalue;
      int recfound =0;
	  String dataRidText,dataRtype,finalqry="",finalqry1;
	  String headcddata,errmsg="";
	  String suserr_str="X";
	  AudHeadData hdobj=new AudHeadData();
	  String indheadqry="";
	  int seqcnt=0;
	  if (hdorpar.equals("H"))
	  	  indheadqry ="select DRL_RTRDETAILS,DRL_TYPE from auditheadsprm_aud, DATARTRLOGIC_AUD where AHP_CODE='" + audhead +"' and  drl_id=AHP_DRLID";
	  else
	  	  indheadqry="select DRL_RTRDETAILS,DRL_TYPE from auditprm_aud, DATARTRLOGIC_AUD where AUP_CODE='"+ audhead +"' and  drl_id=AUP_DATARTRCODE";

	  try
	  {
	     PreparedStatement pstinhead = audconn.prepareStatement(indheadqry);
  	     ResultSet rs1 =pstinhead.executeQuery();
	     while (rs1.next())
		 {

			dataRidText = rs1.getString(1);
			dataRtype=rs1.getString(2);
			if (dataRtype.equalsIgnoreCase("Q"))
			   {
				  finalqry=substitute_query_codes(audconn,objBatch,dataRidText,headObjPair,keypair,condPairList);
				  batchcd=objBatch.getAudbatcd();
					//changed on 4/5/2013 12.56 pm
 				  PreparedStatement  pstseq=null;
				  ResultSet rsseq =null;

				  try
				  {
					pstseq =audconn.prepareStatement("select sucerrseq.nextval seqno from dual");
					rsseq=pstseq.executeQuery();
					while (rsseq.next())
					 {
					   seqcnt =rsseq.getInt(1);
					 }
				  }
				  catch (SQLException se)
				  {
				    System.out.println("sequence SQL Exception= "+se);
				  }
			   //   System.out.println("reading seqcnt= "+seqcnt);
 			      execute_query_from_oracle(audconn,batchcd,hdorpar,audhead,hddatastr,finalqry,errmsg,seqcnt);
   				  PreparedStatement  pstinsert=null;
				  ResultSet rsinsert =null;
                  suserr_str="X";
				  while(true)
				     {
					   try
						 {
					pstinsert =audconn.prepareStatement("select serrid,suserrtxt  from  sucorerr where serrid="+seqcnt);
							rsinsert=pstinsert.executeQuery();
							while (rsinsert.next())
							 {
							   int seq=rsinsert.getInt(1);
                               suserr_str=rsinsert.getString(2);
						     }
							 if (suserr_str.equals("SUCCESS") || suserr_str.equals("ERROR"))
								 break;
					     }
					     catch (SQLException se)
					     {
						   System.out.println("****sucess or error SQL Exception***= "+se);
					     }
						 
				     }
				}
				if (suserr_str.equals("SUCCESS"))
				   recfound=1;
				else
				  recfound=0;
             //   System.out.println("id= " +seqcnt+" text="+ suserr_str +"recfound = "+recfound);
		 }
		  return recfound;

		 //rs1.close();
	  }
	  catch (SQLException se1)                             //ERROR POINT 1
	  {
	      System.out.println("ERROR POINT 1 = SQL Error " + se1);
	      return recfound;
	  }
	  catch (Exception se1)
	  {
	      System.out.println("ERROR POINT 1 = Other Error " + se1);
	      return recfound;
	  }

    }//end of execute_head_proc

	static String substitute_query_codes(Connection audconn,AudBatchData objBatch,String dataquery,Hashtable headObjPair,Hashtable keypair, Hashtable condPairList)
	{
		// System.out.println(" in substitute==="+ dataquery);
		 int i=1;
		 int pcd1=0,pcd2=0,pcd3=0,pcd4=0,pcd5=0;
		 int pcd41;
		 int n1=0, n2=0, n3=0;

		 //  System.out.println(" pcd 5 @=  "+pcd5);
		 String drretr_id="";
	     String condcode=new String();
		// while (true)
		 {
		 	 pcd1=dataquery.indexOf("$");   // 138    cond def
			 //System.out.println("pcd1=" +pcd1);
			 while (pcd1 >0)  //cond definition
		  	 {
				i++;
				int pcd12=dataquery.indexOf("$",pcd1+1);   // 138    cond def
			  // System.out.println(" pcd12 Š=  "+pcd12);
				int pcd13=dataquery.indexOf("^",pcd1);   // ???? use other variavble
			  // System.out.println("1pcd13 ^=  "+pcd3);

				condcode=dataquery.substring(pcd1+1,pcd13);
			  //  System.out.println("condcode=  "+condcode);
				String condtext=new String();
				condtext=dataquery.substring(pcd13+1,pcd12);
			  //  System.out.println("condtext=  "+condtext);
				condPairList.put(condcode,condtext);
				dataquery = dataquery.substring(0,pcd1)+dataquery.substring(pcd12+1);
				//System.out.println("Dataquery= "+dataquery);
				pcd1=dataquery.indexOf("$");   // 138    cond def
				//System.out.println("pcd1 in loop"+pcd1);
 		     }
			 //System.out.println("dataquery="+dataquery);

			 //System.out.println("key===="+condcode+"   condition text===="+condPairList.get(condcode));
     /*======== //data items  &head code~data item&  ================= */
	         i=1;
			 pcd4=dataquery.indexOf("&");  //163  data items
      		// System.out.println("pcd4=" +pcd4);
	  		 while (pcd4>0)
	  		 {
				   pcd41 =dataquery.indexOf("~",i);  //~ position
				//   System.out.println("11.....pcd41=" +pcd41);
				   String pcd41_hdcd =dataquery.substring(pcd4+1,pcd41);  //get here head code
				  // System.out.println("11.....hdcd=" +pcd41_hdcd);
				   String sqlqry="select ahp_drlid from auditheadsprm_aud where  ahp_code='"+pcd41_hdcd+"'"; // ??? where cond column wrong
				   //System.out.println("sqlquery.....=" +sqlqry);
				   try
					{
					   //System.out.println("bef p statement");
					   PreparedStatement pstheaddr1 = audconn.prepareStatement(sqlqry);
					   //System.out.println("aft p statement");
					   ResultSet rs_drlg =pstheaddr1.executeQuery();
					   //System.out.println("after resultset statement");
					   while (rs_drlg.next())
					   {
						  drretr_id =rs_drlg.getString(1);   //collecting dataretr id of headcode in pcd41_hdcd variable
					//	  System.out.println("drretr_id="+drretr_id);
					   }
					   //System.out.println("after resultset statement loop ");
					   rs_drlg.close();
					 }
					 catch (SQLException se1)                             //ERROR POINT 4
					 {
						 System.out.println("ERROR POINT 4 = SQL Error " + se1);
					 }
					 catch (Exception e1)
					 {
						 System.out.println("ERROR POINT 4 = other Error " + e1);
					 }
					AudHeadData hdobj;
					int pcd42=0;
					try
					{
						//collect object of AuditHeadData class from Hashtable headObjPair

					   hdobj =(AudHeadData)headObjPair.get(pcd41_hdcd);
				//	   int pcd42=dataquery.indexOf("£",pcd4+1);
					  // System.out.println("dataquery="+dataquery);
					   pcd42=dataquery.indexOf("&",pcd4+1);
					   //System.out.println("pcd42=" +pcd42);
					   String data_item =dataquery.substring(pcd41+1,pcd42);
					   //System.out.println("data_item ="+data_item);
					   sqlqry ="select dol_datatype d1,dol_dbcolno d2 from detailsofdrlogic_aud where dol_drlid='"+drretr_id+"' and dol_inuse='"+"Y"+"' and " +"dol_alias ='"+data_item+"'";      //column aliases
					   //System.out.println("sqlquery -data item ="+ sqlqry);
					   PreparedStatement pstheaddr1 = audconn.prepareStatement(sqlqry);
					   //System.out.println("bef pre pstheaddr1 statement");
					   ResultSet rs_drlg1 =pstheaddr1.executeQuery();
					   //System.out.println("after rs_drlg resultset");
					   String coltype;
						 // int colno;
					  while (rs_drlg1.next())
						{

							int cno=rs_drlg1.getInt(2);
							coltype=rs_drlg1.getString(1);
						//	System.out.println("cno@@@@=  "+cno);
							String colvalue = hdobj.getValue(cno);
							//System.out.println("colvalue="+colvalue);
							/*if (coltype.equalsIgnoreCase("C"))
								  colvalue ="'" +colvalue +"'";             /// ??? problem  -how to handle date --  decided to give quotes in query*/
                          //  System.out.println("1=== " + dataquery.substring(0,pcd4));
                           //System.out.println("2== " + colvalue);
                        //   System.out.println("3== " + dataquery.substring(pcd42+1));
							dataquery=dataquery.substring(0,pcd4)+colvalue+dataquery.substring(pcd42+1);  //------ seems to be wrong
							//System.out.println("after dataquery= " +dataquery);
						}
					//	rs_drlg1.close();
				 }
			   catch (SQLException se1)                             //ERROR POINT 5
				 {
					System.out.println("ERROR POINT 5 = SQL Error " + se1);
				 }
				 catch (Exception se1)
				 {
					System.out.println("ERROR POINT 5 = other Error " + se1);
				 }
//          		 pcd4=dataquery.indexOf("£");
				 //pcd4=dataquery.indexOf("&", pcd42+1);      // here was a mistake  old statement pcd4=dataquery.indexOf("&")
				 pcd4=dataquery.indexOf("&");
				 //System.out.println("pcd4=" +pcd4);
             }

			 //System.out.println("n1=" +n1);  // pcd3
			 //System.out.println("dataquery=" +dataquery);
			 n1=dataquery.indexOf("|");;
			 while (n1>0)   // keyword insertion
			 {
				 //System.out.println("Inside n1+1=" +(n1+1));
				 n3=dataquery.indexOf("|",n1+1);;
				// System.out.println("n3=" +n3);
				 String keyval=dataquery.substring(n1+1,n3);
				 //System.out.println("Keyvalue=:"+keyval);
				 String keyvalue=(String)keypair.get(keyval);
				 //System.out.println("Keyvalue=:"+keyvalue);
				 dataquery=dataquery.substring(0,n1)+ keyvalue +dataquery.substring(n3+1);
				 //System.out.println("dataquery=:"+dataquery);
				 n1=dataquery.indexOf("|");
			 }
			  //System.out.println(" keyword insertion dataquery="+dataquery);

/*
			 pcd2=dataquery.indexOf("§");     //167   cond use
			 System.out.println("pcd2=" +pcd2);
			 while (pcd2>0)   //condition  insertion
			 {
				 int pcd21=dataquery.indexOf("§",pcd2+1);
				 String condval=dataquery.substring(pcd2+1,pcd21);
				 System.out.println("Condval=:"+condval);
				 String condvalue=(String)condPairList.get(condval);
				 System.out.println("Cond value=:"+condvalue);
				 dataquery=dataquery.substring(0,pcd2)+ condvalue +dataquery.substring(pcd21+1);
				 System.out.println("dataquery=:"+dataquery);
				 pcd2=dataquery.indexOf("§");
			 }
*/
			pcd5=dataquery.indexOf("@");     // for database link
			//System.out.println("pcd5=" +pcd5);
			while (pcd5>0)
			 {
			   //System.out.println(" in pcd 5 "+pcd5);
			   int pcd51 =dataquery.indexOf("@",pcd5+1);
		   // System.out.println(" pcd 51 @=  "+pcd51);
			   String keyval =dataquery.substring(pcd5+1,pcd51);
			   String keyvalue=(String)keypair.get(keyval);
			  // System.out.println("keyval=  "+keyval +"  keyvalue ="+keyvalue);
			   String dataquery1 =dataquery.substring(0,pcd5);
			 //System.out.println("1..="+dataquery);
			   String dataquery2=dataquery.substring(pcd51+1);
			 //System.out.println("2..="+dataquery1);
			  dataquery =dataquery1 +"@"+keyvalue+" "+dataquery2;
			 //System.out.println("3..."+dataquery);
			   pcd5=dataquery.indexOf("@",pcd51+1);
			 }
			 //System.out.println(pcd1+"  " +pcd2+" " +pcd3+"  "+pcd4 +"  "+pcd5);
		/*	 if (pcd1 <=0 && pcd2 <=0 && pcd3 <=0 && pcd4 <=0 && pcd5<=0)               // this if is unnecessary
				 break; */

        }
	//	System.out.println("Final after substitute=" +dataquery);

		                                // loop is unnecessary
        return dataquery;
    }
	//static void excute_query_from_oracle(Connection audconn,String batcd,String hdorpar,String audhead,String parcdstr,String finalqry,String errormsg) throws Exception
//execute_query_from_oracle(audconn,batchcd,"H",audhead,new String(),finalqry,errmsg);
   static void execute_query_from_oracle(Connection audconn,String batchcd,String hdorpar,String audhead,String parcdstr,String finalqry,String errmsg,int err_seqno) throws Exception
	{
  	  try
	  {

	   String procstr="{call INSERT_DATA_FROM_QUERY(?,?,?,?,?,?,?)}";
       CallableStatement cs = audconn.prepareCall(procstr);
	 //  System.out.println("1");
       cs.setString(1,batchcd);
	  // System.out.println("2");
       cs.setString(2,hdorpar);
	   //System.out.println("3===" + audhead);
   	   cs.setString(3,audhead);
	   //System.out.println("4");
   	   cs.setString(4,parcdstr);
	   //Systpem.out.println("5==" +finalqry);
	   cs.setString(5,finalqry);
	   //System.out.println("6");
       cs.registerOutParameter(6,java.sql.Types.VARCHAR);
   	   cs.setInt(7,err_seqno);
	   //System.out.println("BEF");
       cs.executeUpdate();
	   //System.out.println("AFT");
	   errmsg = cs.getString(6);


//     System.out.println("error message="+errmsg);
      }
	  catch (SQLException se1)                             //ERROR POINT 3
  		{
	      System.out.println("ERROR POINT 3 = SQL Error " + se1);
	    }
	  catch (Exception e1)
	    {
	     System.out.println("ERROR POINT 3 = other Error " + e1);
	    }

	}


   public static int execute_parameter_data(Connection audconn,Connection bnkconn,String hdorpar,String headcd,String batchcd,AudBatchData objBatch,Hashtable headObjPair,Hashtable keypair,Hashtable condPairList,String hddatastr,int passcnt)
   {
	   try
	   {

        String strsubhead1="select aud_prmcode from audithdprmmap_aud where aud_headcode='"+headcd+"'";
        PreparedStatement pstsubhead2 = audconn.prepareStatement(strsubhead1);
        ResultSet rs4=pstsubhead2.executeQuery();
        int ml4=0;
	    while(rs4.next())  //......... 4
		 {
	 	      String parcode =rs4.getString(1);
		      AuditData.execute_head_proc(audconn,bnkconn,"P",parcode, batchcd, objBatch,headObjPair, keypair,condPairList, hddatastr);






		 }//........ 4

	      return 1;
	  }

      catch(SQLException se)
	  {
	  		   return 1;
      }
      catch(Exception e)
	  {
	  		   return 1;
      }


   }
}

