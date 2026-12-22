package commonClasses;
import commonClasses.*;
import java.lang.*;
import java.sql.*;

public class commonConnection {

  public static Connection Connect(String DatebaseCode,String user,String password,String ConnectString) throws Exception
   {
       java.sql.Connection cn=null;
       String forNameStr="";
       String dsnStr="";
	   try
	   {
//System.out.println(password+" *****************************************"+user);
/*
for type 4 connection
=== Class.forName("oracle.jdbc.OracleDriver") ;
    connectionString -- 172.100.30.1:1522:list10g
    dsn="jdbc:oracle:thin:"+user+"/"+password+"@"+ConnectString;
    cn=java.sql.DriverManager.getConnection(dsn);
for type 1 connection
=== Class.forName("sun.jdbc.odbc.JdbcOdbcDriver");
    connectionString -- name of odbc e.g. erp
	dsn="jdbc:odbc:"+ConnectString;
    cn=java.sql.DriverManager.getConnection(dsn,user,password);
*/
		   if(DatebaseCode.equals("O"))
		   {

				forNameStr="oracle.jdbc.OracleDriver";
				dsnStr="jdbc:oracle:thin:"+user+"/"+password+"@"+ConnectString;
		      Class.forName(forNameStr);
		   	  //System.out.println("Driver Loaded");
		 	  cn=java.sql.DriverManager.getConnection(dsnStr);
			 // System.out.println("Successfully Connected To Oracle");
		   }
		  else if(DatebaseCode.equals("M"))
		   {
			Class.forName("com.mysql.jdbc.Driver");
		    //System.out.println("Driver Loaded");
		    cn=java.sql.DriverManager.getConnection("jdbc:mysql://"+ConnectString,user,password);
		    System.out.println("Successfully Connected to Mysql");
		   }
		 }
	   catch (Exception e)
	   {
            e.printStackTrace();
             //throw new Exception ("not connect "+e.toString());
	   }
	   return (cn);
   }
}
