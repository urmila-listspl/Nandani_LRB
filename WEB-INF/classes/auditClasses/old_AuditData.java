package auditClasses;


import java.sql.*;
import java.util.*;
//import commonClasses.*;


public class AuditData
{
    public static String execute_head_proc(Connection audconn, Connection bnkconn,String audbatch,String audhead) throws Exception
    {
	   /* String  dataRidText ="";

		System.out.println("IN JAVA CLASS"+audbatch+"=="+audtype);

		String mainhdqry ="select AHD_HEADCODE from auditheadsdtl_aud where AHD_TYPECODE ='" +audtype+"'";

		PreparedStatement psthdqry=audconn.prepareStatement(mainhdqry);

		ResultSet rs=psthdqry.executeQuery();*/

		while (rs.next())
		{
		    String audhead = rs.getString(1);
			System.out.println("audhead =" +audhead);
			String indheadqry ="select DRL_RTRDETAILS from auditheadsprm_aud, DATARTRLOGIC_AUD where AHP_CODE ='" + audhead +"' and  drl_id=AHP_DRLID";
		    PreparedStatement pstinhead = audconn.prepareStatement(indheadqry);
			ResultSet rs1 =pstinhead.executeQuery();
			while (rs1.next())
			{

			   dataRidText = rs1.getString(1);
			}
		    System.out.println("IN JAVA CLASS....9");
            execute_bankdata_retrieve(bnkconn,dataRidText);

        }
        return "1";
    }

	public static ResultSet execute_bankdata_retrieve(Connection bnkconn , Connection audconn,String dataRidText) throws Exception
	{
	   PreparedStatement pstbankdata = bnkconn.prepareStatement(dataRidText);
	   PreparedStatement pstinsdata =audconn.prepareStatement("insert into audit_data(  )values ( =========)");
	   ResultSet rs2=pstbankdata.executeQuery();
	   while (rs2.next())
	   {
	     //  System.out.println(rs2.getString(1)+"===" +rs2.getString(2));
		 
		 
	   }
	   return rs2;
	}
}
