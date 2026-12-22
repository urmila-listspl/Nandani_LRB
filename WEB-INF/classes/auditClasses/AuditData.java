package auditClasses;

import java.sql.*;
import java.util.*;

public class AuditData
{

 //  public static void execute_head_proc(Connection audconn,Connection bnkconn,String hdorpar,String audhead,AudBatchData objBatch,Hashtable headObjPair,Hashtable keypair,Hashtable condPairList) throws Exception
// execute_head_proc(audit data conn, custodian conn, headorpara, batch code, head code, parent1 code, parent1 rowno, parent2 code, parent2 rowno, parent3 code, parent3 rowno, keywords)   total 11 paras
	public static int execute_head_proc(Connection audconn,Connection bnkconn,String hdorpar,String batchcd,String audhead,String parent1cd,int parent1rowno,String parent2cd,int parent2rowno,String parent3cd,int parent3rowno,String key_words)
    {
		int recfound =0;
		String suserr_str="X";
		String dataRidText,dataRtype,finalqry="",finalqry1,indheadqry="", proc="", kwords, subqry="";
		String dataRid ="";
		int seqcnt=0;

		kwords = key_words;

	  	if (hdorpar.equals("H"))
	  	/* 	indheadqry ="select DRL_RTRDETAILS,DRL_TYPE from auditheadsprm_aud, DATARTRLOGIC_AUD where AHP_CODE='" + audhead +"' and  drl_id=AHP_DRLID"; */
	  	 	indheadqry ="select DRL_RTRDETAILS,DRL_TYPE,drl_id from auditheadsprm_aud, DATARTRLOGIC_AUD where AHP_CODE='" + audhead +"' and  drl_id=nvl(AHP_DRLID,'"+"DEFAULTID"+"')";
	  	else
	  	  	indheadqry="select DRL_RTRDETAILS,DRL_TYPE ,drl_id from auditprm_aud, DATARTRLOGIC_AUD where AUP_CODE='"+ audhead +"' and  drl_id=nvl(AUP_DATARTRCODE,'"+"DEFAULTID"+"')";

	  	try    // try 1
	  	{
	 		PreparedStatement pstinhead = audconn.prepareStatement(indheadqry);
  	     	ResultSet rs1 =pstinhead.executeQuery();
	     	while (rs1.next())    // while 1
		 	{

				dataRidText = rs1.getString(1);
				dataRtype=rs1.getString(2);
				dataRid =rs1.getString(3);
				finalqry = dataRidText;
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
				catch (Exception se)
				{
					System.out.println("sequence SQL Exception in execute_head_proc ERROR POINT 1= "+se);
				}
				finally
				{
				    rsseq.close(); pstseq.close();
				}

			 //  if (dataRid.equalsIgnoreCase("SAMPDR")==false)
				 {
				  kwords = AuditData.add_or_replace_keyword(kwords, "seqno", ""+seqcnt);
			     }
             //  System.out.println("kwords in exec query proc  ="+ kwords);
				if (dataRtype.equalsIgnoreCase("Q"))	// if 1 in while 1
			   	   {
				  // System.out.println("Before execute_query_from_oracle");
                      	execute_query_from_oracle(audconn,batchcd,hdorpar,finalqry,audhead,kwords,parent1cd,parent1rowno,parent2cd,parent2rowno,parent3cd,parent3rowno,seqcnt);
					//System.out.println("After execute_query_from_oracle");
				   }
  				else if (dataRtype.equalsIgnoreCase("P"))
				   {
 				 	 try
					 {
               		   subqry = "select substitute_codes('"+batchcd+"','"+hdorpar+"','"+finalqry+"','"+audhead+"','"+kwords+"','"+parent1cd  +"',"+parent1rowno;
				 	   subqry = subqry+",'"+parent2cd+"',"+parent2rowno+",'"+parent3cd+"',"+parent3rowno+") subcodes from dual";
				       pstseq =audconn.prepareStatement(subqry);
					   rsseq=pstseq.executeQuery();
				  	   while (rsseq.next())
						{
							proc =rsseq.getString(1);
						}
				 	  }
					  catch (SQLException se)
					  {
						System.out.println("sequence SQL Exception execute_head_proc  ERROR POINT 2= "+se);
					  }
					  finally
					  {
					   rsseq.close(); pstseq.close();
					  }
				    String procstr="{call " + proc + "}";
					//System.out.println("Procstr  ="+procstr);
       				CallableStatement cs = audconn.prepareCall(procstr);
					cs.executeUpdate();

				}	// end of if 1 in while 1
				PreparedStatement  pstinsert=null;
				ResultSet rsinsert =null;
				suserr_str="X";
				while(true)	// while 2
				{
					try
					{
						pstinsert =audconn.prepareStatement("select suserrtxt from sucorerr where serrid="+seqcnt);
						rsinsert=pstinsert.executeQuery();
						while (rsinsert.next())
						{
							suserr_str=rsinsert.getString(1);
						}
//						System.out.println("Oracle Process Sequence = "+ seqcnt + "  Status = " + suserr_str);
						if (suserr_str.equals("SUCCESS") || suserr_str.equals("ERROR"))
							break;
					}
					catch (SQLException se)
					{
						System.out.println("****sucess or error SQL Exception***= ERROR POINT 3"+se);
					}
				}	// end while 2
				try
				{
				  rsinsert.close();
				  pstinsert.close();
				}
				catch (SQLException se)
				{
			  		System.out.println("closing resultset ="+se);
				}
				//System.out.println("Oracle Process Sequence = "+ seqcnt + "  Status = " + suserr_str);
				if (suserr_str.equals("SUCCESS"))
					recfound=1;
				else
				  	recfound=0;
            }	// end while 1

			 try
			  {
  		       rs1.close();
			   pstinhead.close();
			  }
			  catch (SQLException se1)                             //ERROR POINT 5
			  {
				System.out.println("closing rs1 Error Point 5  " + se1);
			  }
			  catch (Exception se1)
			  {
				System.out.println("Other error rs1 Error Point 5  " + se1);
			  }
			 //   System.out.println("id= " +seqcnt+" text="+ suserr_str +"recfound = "+recfound);
			return recfound;
		}	// end try 1

		 //rs1.close();
		catch (SQLException se1)                             //ERROR POINT 4
		{
			System.out.println("SQL Error  ERROR POINT 4  " + se1);
			return recfound;
		}
		catch (Exception se1)
		{
			System.out.println("Other Error   ERROR POINT 4 " + se1);
			return recfound;
		}
    }//end of execute_head_proc

	static void execute_query_from_oracle(Connection audconn,String batchcd,String hdorpar,String finalqry,String audhead,String kwords,String parent1cd,int parent1rowno,String parent2cd,int parent2rowno,String parent3cd,int parent3rowno,int err_seqno) throws Exception
	{
 	    CallableStatement cs =null;
  		try
	  	{
	   		String procstr="{call INSERT_DATA_FROM_QUERY(?,?,?,?,?,?,?,?,?,?,?,?)}";
       	    cs = audconn.prepareCall(procstr);
	 		//System.out.println("in 1"+batchcd);
			cs.setString(1,batchcd);
			//System.out.println("2"+hdorpar);
			cs.setString(2,hdorpar);
			//System.out.println("3===" + finalqry);
			cs.setString(3,finalqry);
			cs.setString(4,audhead);
			//System.out.println("4"+audhead);
			cs.setString(5,kwords);
			//System.out.println("5"+kwords);
			cs.setString(6,parent1cd);
		  	//System.out.println("6"+parent1cd);
			cs.setInt(7,parent1rowno);
			//System.out.println("7"+parent1rowno);
			cs.setString(8,parent2cd);
		  	//System.out.println("8"+parent2cd);
			cs.setInt(9,parent2rowno);
			//System.out.println("9"+parent2rowno);
			cs.setString(10,parent3cd);
			//System.out.println("10"+parent3cd);
			cs.setInt(11,parent3rowno);
			//System.out.println("11"+parent3rowno);
			cs.setInt(12,err_seqno);
			//System.out.println("12"+err_seqno);
			cs.executeUpdate();
			System.out.println("\t\t\t AFTER Processing of "+audhead );
		}
	  	catch (SQLException se1)                             //ERROR POINT 5
  		{
	    	System.out.println(" SQL Error  ERROR POINT 5 " + se1);
	    }
	  	catch (Exception e1)
	    {
	    	System.out.println("other Error  ERROR POINT 5 " + e1);
	    }
		finally
		{
		   cs.close();
		}

	}
	public static String add_or_replace_keyword(String cur_kword, String repl_kword, String new_val)
	{
	 	int pcd1=0,pcd2=0,pcd3=0,pcd4=0,pcd5=0;
		String concode = "";
		//System.out.println("in");
  		try
	  	{
			pcd1=cur_kword.indexOf("#"+repl_kword+"~");

			if (pcd1 >= 0)
			{
				pcd2 = cur_kword.indexOf("~", pcd1+1);
				pcd3 = cur_kword.indexOf("#", pcd2+1);
				if (pcd2 >= 0 && pcd3 >= 0)
				{
					concode=cur_kword.substring(0,pcd2+1)+new_val+cur_kword.substring(pcd3);
				}
				else
				{
					concode = cur_kword;
				}
			}
			else
			{
				concode = concode + repl_kword + "~" + new_val + "#";
			}
			//System.out.println("In auditdata =       "+concode);
			return concode;
		}
	  	catch (Exception e1)
	    {
	    	System.out.println(" other Error  ERROR POINT 6 " + e1);
			return cur_kword;
	    }
	}
}

