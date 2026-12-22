package commonClasses;
import java.sql.*;

public class QueryRpt_Proc
{
	public static void CallQueryRpt_Proc(String proc_nm,Connection conn)
	{
		//System.out.println("--------In CallQryRpr_Proc Java---------"+proc_nm);
		try
		{
			CallableStatement cs=null;
			Connection cn=conn;
			String procArg = "";
			int i=0;
			int j=0;
			int len=0;
			String temp[]=null;

			len=i;
			System.out.println("proc_nm------>"+proc_nm);
			procArg = proc_nm.substring(proc_nm.indexOf("(")+1,proc_nm.indexOf(")"));
			System.out.println("procArg------>"+procArg);
			cs = cn.prepareCall("{ call "+proc_nm+" }");
			cs.execute();
			cs.close();
			//System.out.println("procArg------>"+procArg);
	/*		for(j=0;j<len;j++)
			{
				if((prmType[j].toUpperCase().equals("DOUBLE")) || prmType[j].toUpperCase().equals("NUMBER"))
				cs.setDouble(j,Double.parseDouble(prmStr[j]));
				else if(prmType[j].toUpperCase().equals("STRING"))
				cs.setString(j,prmStr[j]);
				else if(prmType[j].toUpperCase().equals("INTEGER"))
				cs.setInt(j,Integer.parseInt(prmStr[j]));
			}*/
			//System.out.println("..............End..........");
		}
		catch(Exception e)
		{
			e.printStackTrace();
		}
	}

}