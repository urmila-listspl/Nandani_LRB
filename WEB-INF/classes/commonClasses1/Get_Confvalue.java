package commonClasses;
import java.sql.*;
import java.util.*;
import commonClasses.dbEnginePack.*;
import commonClasses.read_ini.*;
import commonClasses.commonConnection.*;

public class Get_Confvalue
{
    static String  m_varvalue;
    /** Creates a new instance of Class */
     public static String Parameter(String fn_module,String fn_varname,Connection conn) throws Exception
   {
       Connection cn=conn;
	   //System.out.println(" Connection "+cn);
       fn_module="'"+fn_module+"'";
	   fn_varname="'"+fn_varname+"'";
	   String valueStr =fn_module+","+fn_varname;
	   try
	   {
		   PreparedStatement ps = cn.prepareStatement("select df_get_confvalue("+valueStr+") from dual");
		   ResultSet rs=ps.executeQuery();
		   while(rs.next())
		   {
				m_varvalue = rs.getString(1);
		   }
			// ps.close;
			// rs.close;
		}
		catch(Exception e)
		{
			System.out.println("=========Exception While getting value from df_get_confvalue ");
 		}
       return( m_varvalue);
   }
     public static void main(String argv[])
     {
	 	//System.out.println(" start ");
         Get_Confvalue cf =new Get_Confvalue();
		 //Get_Confvalue.Parameter("MIM","PLANT_APPL",Erp_Connection.Connect("0","erp","erp","erp"));
		 //System.out.println(" m_varvalue "+m_varvalue);
     }
}
