package auditClasses;


import java.sql.*;
import java.util.*;



public class AuditData
{

 //  public static void execute_head_proc(Connection audconn,Connection bnkconn,String hdorpar,String audhead,AudBatchData objBatch,Hashtable headObjPair,Hashtable keypair,Hashtable condPairList) throws Exception
    public static void execute_head_proc(Connection audconn,Connection bnkconn,String hdorpar,String audhead,String batchcd,AudBatchData objBatch,Hashtable headObjPair,Hashtable keypair,Hashtable condPairList)
     {
	  AudHeadData Obj=new AudHeadData();
	  String adt_batchcd, adt_audithead, adt_hradrowno, adt_parameter, adt_pararowno, adt_autoormanua;
      String adt_type;
	  String [] adt_avalue;

	  String dataRidText,dataRtype,finalqry,finalqry1;
	  String headcddata,errmsg="";
	  AudHeadData hdobj=new AudHeadData();;
	  String indheadqry ="select DRL_RTRDETAILS,DRL_TYPE from auditheadsprm_aud, DATARTRLOGIC_AUD where AHP_CODE='" + audhead +"' and  drl_id=AHP_DRLID";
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
			   //finalqry=substitute_query_codes(dataRidText,objBatch,headObjPair,keypair,condPairList);
			   finalqry=substitute_query_codes(audconn,objBatch,dataRidText,headObjPair,keypair,condPairList);
			 //  execute_query_from_oracle(audconn,batchcd,"H",audhead,new String(),finalqry,errmsg);\
			    batchcd=objBatch.getAudbatcd();
				/*=======
				  select   from 
				*/
	           execute_query_from_oracle(audconn,batchcd,hdorpar,audhead,new String(),finalqry,errmsg);
	           }
		 }
	  }
	  catch (SQLException se1)                             //ERROR POINT 1
	  {
	      System.out.println("ERROR POINT 1 = SQL Error " + se1);
	  }
	  catch (Exception se1)
	  {
	      System.out.println("ERROR POINT 1 = SQL Error " + se1);
	  }

    }//end of execute_head_proc

    //static String substitute_query_codes(String dataquery,AudBatchData objBatch,Hashtable headObjPair,Hashtable keypair,Hashtable condPairList)
	static String substitute_query_codes(Connection audconn,AudBatchData objBatch,String dataquery,Hashtable headObjPair,Hashtable keypair, Hashtable condPairList)
	{
       int i=1;
	   int pcd1=dataquery.indexOf("Š",i);   // 138    cond def
	   int pcd2=dataquery.indexOf("§");   //167   cond use
	   int pcd3=dataquery.indexOf("¶");    //182   keywords
	   int pcd4=dataquery.indexOf("£");    //163  data items
	   String drretr_id="";

	  while (pcd1 >0)  //cond definition
      {
        i++;
        int pcd12=dataquery.indexOf("Š",pcd1+1);   // 138    cond def
      // System.out.println("pcd2=  "+pcd12);
        int pcd13=dataquery.indexOf("^",pcd12);   // ???? use other variavble
      // System.out.println("pcd3 ^=  "+pcd3);
	    String condcode=new String();
	    condcode=dataquery.substring(pcd1+1,pcd3);
	  //  System.out.println("condcode=  "+condcode);
        String condtext=new String();
        condtext=dataquery.substring(pcd13+1,pcd12);
      //  System.out.println("condtext ^=  "+condtext);
        condPairList.put(condcode,condtext);
        dataquery = dataquery.substring(0,pcd1)+dataquery.substring(pcd12+1);
        //System.out.println("**222**"+dataquery);
	    pcd1=dataquery.indexOf("Š");   // 138    cond def
	    //System.out.println("pcd1 in loop"+pcd1);
      }
	  i=1;
	  int pcd41;

	  while (pcd4>0)    //data items  £head code~data item£
	  {

	    pcd41 =dataquery.indexOf("~",i);  //~ position
	   String pcd41_hdcd =dataquery.substring(pcd4+1,pcd41);  //get here head code
	   String sqlqry="select ahp_drlid from auditheadsprm_aud where  ahp_code='"+pcd41_hdcd+"'"; // ??? where cond column wrong
	    try
		{

		   PreparedStatement pstheaddr1 = audconn.prepareStatement(sqlqry);
		   ResultSet rs_drlg =pstheaddr1.executeQuery();

		   while (rs_drlg.next())
			{
			  drretr_id =rs_drlg.getString(1);   //get dataretr id of headcode in pcd41_hdcd variable
			}
		 }
		 catch (SQLException se1)                             //ERROR POINT 4
	  	 {
	     	 System.out.println("ERROR POINT 4 = SQL Error " + se1);
	   	 }
	     catch (Exception e1)
	  	 {
	       	 System.out.println("ERROR POINT 4 = other Error " + e1);
	  	 }
		try
		{
			//collect object of AuditHeadData class from Hashtable headObjPair
		  AudHeadData hdobj =(AudHeadData)headObjPair.get(pcd41_hdcd);
		  int pcd42=dataquery.indexOf("£",pcd4+1);
		  String data_item =dataquery.substring(pcd41+1,pcd42);
		  sqlqry ="select  dol_dbcolno,dol_datatype from detailsofdrlogic_aud where dol_drlid='"+drretr_id+" and dol_inuse='"+"Y"+"' and " +"dol_alias ='"+data_item+"'";      //column aliases
		  PreparedStatement pstheaddr1 = audconn.prepareStatement(sqlqry);
		  ResultSet rs_drlg =pstheaddr1.executeQuery();
		  String coltype;
		  int colno,colindex;
		  while (rs_drlg.next())
			{
			    colno=rs_drlg.getInt(1);coltype=rs_drlg.getString(2);
				String colvalue = hdobj.getValue(colno);
				if (coltype.equalsIgnoreCase("C"))
				      colvalue ="'" +colvalue +"'";             /// ??? problem  -how to handle date
				dataquery=dataquery.substring(0,pcd4)+" " +colvalue+dataquery.substring(pcd4+1,pcd42);
			}
		 }
		 catch (SQLException se1)                             //ERROR POINT 2
  		  {
	        System.out.println("ERROR POINT 2 = SQL Error " + se1);
	      }
	     catch (Exception se1)
	      {
	      System.out.println("ERROR POINT 2 = other Error " + se1);
	      }
          pcd4=dataquery.indexOf("£");
     }
	 while (pcd3>0)   // keyword insertion
     {
	   int pcd31= dataquery.indexOf("¶",pcd3+1);
	   String keyval=dataquery.substring(pcd3+1,pcd31);
       System.out.println("Keyvalue=:"+keyval);
       String keyvalue=(String)keypair.get(keyval);
       System.out.println("Keyvalue=:"+keyvalue);
	   dataquery=dataquery.substring(0,pcd3)+ keyvalue +dataquery.substring(pcd31+1);
 	   System.out.println("dataquery=:"+dataquery);
       pcd3=dataquery.indexOf("¶");
     }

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
     return dataquery;
 }
	//static void excute_query_from_oracle(Connection audconn,String batcd,String hdorpar,String audhead,String parcdstr,String finalqry,String errormsg) throws Exception
//execute_query_from_oracle(audconn,batchcd,"H",audhead,new String(),finalqry,errmsg);
   static void execute_query_from_oracle(Connection audconn,String batchcd,String hdorpar,String audhead,String parcdstr,String finalqry,String errmsg) throws Exception
	{
  	  try
	  {
       CallableStatement cs = audconn.prepareCall("INSERT_DATA_FROM_QUERY(?,?,?,?,?,?,?)");
       cs.setString(1,batchcd);
       cs.setString(2,hdorpar);
   	   cs.setString(3,audhead);
   	   cs.setString(4,parcdstr);
	   cs.setString(5,finalqry);
       cs.registerOutParameter(6,java.sql.Types.VARCHAR);
       cs.executeUpdate();
	    errmsg = cs.getString(6);
       System.out.println("error message="+errmsg);
      }
	  catch (SQLException se1)                             //ERROR POINT 3
  		{
	      System.out.println("ERROR POINT 3 = SQL Error " + se1);
	    }
	  catch (Exception e1)
	    {
	     System.out.println("ERROR POINT 3 = other Error " + e1);
	    }

		/*String getDBUSERByUserIdSql = "{call getDBUSERByUserId(?,?,?,?)}";
		callableStatement = dbConnection.prepareCall(getDBUSERByUserIdSql);
		callableStatement.setInt(1, 10);
		callableStatement.registerOutParameter(2, java.sql.Types.VARCHAR);
		callableStatement.registerOutParameter(3, java.sql.Types.VARCHAR);
		callableStatement.registerOutParameter(4, java.sql.Types.DATE);

		// execute getDBUSERByUserId store procedure
		String userName = callableStatement.getString(2);
		String createdBy = callableStatement.getString(3);
		Date createdDate = callableStatement.getDate(4);*/
	}

}

