package commonClasses;
import java.sql.*;
public class ReportProc
{
	public static void CallReportProc(String procnm,double fn_poyr,double fn_pono,int seqno,Connection conn) throws Exception
	{
System.out.println("from  ReportProc ====================="+procnm+"=========="+fn_poyr+"====="+fn_pono+"===="+conn);
		try
		{
			CallableStatement proc =null;
			Connection cn=conn;

			proc = cn.prepareCall("{ call "+procnm+"(?,?,?) }");
	//		proc = cn.prepareCall("{ call Call_delchallan_Rpt (?,?) }");

//			proc.setString(1, procnm);
			proc.setDouble(1, fn_poyr);
			proc.setDouble(2, fn_pono);
			proc.setDouble(3, seqno);
			proc.execute();
		}
		catch(Exception e)
		{
//			proc.close();
		}


	}

	public static void main(String argv[])
	{
		ReportProc mimpost1=new ReportProc();
	}
}