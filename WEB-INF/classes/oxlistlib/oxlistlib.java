package oxlistlib;
import java.lang.*;
import java.sql.*;
import java.io.*;
import java.io.BufferedReader.*;
import java.io.BufferedWriter.*;

public class oxlistlib
{

	static File fn,fn1;
	static FileWriter fw,fw1;
	static String str="Success";
	public static void main(String argv[])
	{
	}

	public static Connection getOracleConnection()
	{
		String line  = new String();
		String dsn   = new String();
		String uname = new String();
		String upass = new String();
		String connstr = new String();

		java.sql.Connection cn=null;
		try
		{
			BufferedReader in = new BufferedReader(new FileReader("c:\\university\\onlineexam.ini"));
//			dsn    = "jdbc:odbc:"+decrypt(in.readLine().trim());
//			uname  = decrypt(in.readLine().trim());
//			upass  = decrypt(in.readLine().trim());

			dsn    = decrypt(in.readLine().trim());
			uname  = decrypt(in.readLine().trim());
			upass  = decrypt(in.readLine().trim());

			in.readLine().trim();
			in.readLine().trim();
			connstr = in.readLine().trim();
//			Class.forName("sun.jdbc.odbc.JdbcOdbcDriver");
//			cn=java.sql.DriverManager.getConnection(dsn,uname,upass);

			System.out.println(uname);
	        dsn = "jdbc:oracle:thin:"+"orgonline"+"/"+"orgonline"+"@"+"172.100.30.1:1521"+":"+"LIST10G";
			//dsn = "jdbc:oracle:thin:"+uname+"/"+upass+"@"+connstr+":"+dsn;
System.out.println("DSN "+dsn);
			Class.forName("oracle.jdbc.OracleDriver");
            cn = java.sql.DriverManager.getConnection(dsn);

			return (cn);
		}
		catch (Exception e)
		{
			System.out.println(e);
		}
		return (null);
	}

	public static int  getCenterCode()
	{
		String line  = new String();
		try
		{
			BufferedReader in = new BufferedReader(new FileReader("c:\\university\\onlineexam.ini"));
			in.readLine().trim();
			in.readLine().trim();
			in.readLine().trim();
			in.readLine().trim();
			int cencd=Integer.parseInt(in.readLine().trim());

			return (cencd);
		}
		catch (Exception e)
		{
			System.out.println(e);
		}
		return (0);
	}

	public static String call_bak(String fname,String path,String user,String password)
	{
		try
		{
			fn = new File(path+"\\backup\\bkp_clgdata.bat");
			boolean ifpresent = fn.exists();
			boolean ifdeleted;
			while(ifpresent)
			{
				ifdeleted = fn.delete();
				if(!ifdeleted)
				{
					ifpresent = fn.exists();
				}
				else
				{
					break;
				}
			}
			fw=new FileWriter(fn);
			String usr = decrypt(user);
			String pas = decrypt(password);
			fw.write("exp "+usr+"/"+pas+" file="+path+"\\backup\\"+fname+".dmp grants = Y tables =(EXAMSESSION_HIST_OEX,EXAMSESSION_TRN_OEX,SUPACTVT_TRN_OEX,STUPAPERSET_PRC_OEX) log="+path+"\\"+fname+".log ");
			fw.write("\nmd c:\\onlineexam_backup \n");
			fw.write("\ncopy "+path+"\\backup\\"+fname+".dmp c:\\onlineexam_backup\\"+fname+".dmp \n");
			fw.write("\nexit");
			fw.close();

			String command = "cmd /C start "+path+"\\backup\\bkp_clgdata.bat ";
			Runtime rt = Runtime.getRuntime();
			Process pr = rt.exec(command);

		}
		catch(Exception e)
		{
			str="failure_backup";
			e.printStackTrace();
		}
		return str;
	}

	public static String call_upload(String fname,String path,String hoststr,String user,String password)
	{
		try
		{
			fn = new File(path+"\\uploadbean\\upload.txt");
			boolean ifpresent = fn.exists();
			boolean ifdeleted;
			while(ifpresent)
			{
				ifdeleted = fn.delete();
				if(!ifdeleted)
				{
					ifpresent = fn.exists();
				}
				else
				{
					break;
				}
			}
			fw=new FileWriter(fn);
			fw.write(user+"\n"+password+"\n"+"cd www \n"+"put "+path+"\\backup\\"+fname+".dmp \n"+"quit \n");
			fw.close();

			fn1 = new File(path+"\\uploadbean\\upload.bat");
			boolean ifpresent1 = fn1.exists();
			boolean ifdeleted1;
			while(ifpresent1)
			{
				ifdeleted1 = fn1.delete();
				if(!ifdeleted1)
				{
					ifpresent1 = fn1.exists();
				}
				else
				{
					break;
				}
			}
			fw1=new FileWriter(fn1);
			fw1.write("ftp -s:"+path+"\\uploadbean\\upload.txt "+hoststr+"\n exit \n");
			fw1.close();

			String command = "cmd /C start "+path+"\\uploadbean\\upload.bat ";
			Runtime rt = Runtime.getRuntime();
			Process pr = rt.exec(command);

		}
		catch(Exception e)
		{
			str="failure_upload";
			e.printStackTrace();
		}
		return str;
	}

	public static String decrypt(String str)
	{
		int offset;
		String newstr = new String();
		String in  = new String("zirYqN8sK1bJ0cZwVjpUuRB3aMDoEkTxSy5eGPvLdn27AXhWgItHQ94Cm6FO#$_lf");
		String out = new String("_$#ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789");
		offset = in.indexOf(str.substring(0,1));
		in = in + in;
		in = in.substring(offset,offset+65);
		newstr = oxlistlib.translate(str.substring(1),out,in);
		return (newstr);
	}

	public static String translate(String strtoconv, String searchin, String replacewith)
	{
		String retstr = new String();
		int i;
		int l = strtoconv.length();
		for (i=0;i<l;i++)
		{
			String c = strtoconv.substring(i,i+1);
			int p = searchin.indexOf(c);
			if (p >= 0)
			{
				retstr = retstr + replacewith.substring(p, p+1);
			}
			else
			{
				retstr = retstr + "*";
			}
		}
		return (retstr);
	}

/*	public static String encrypt(String str)
	{
		RETURN VARCHAR2 IS
		STRING_IN  VARCHAR2(130);
		STRING_OUT VARCHAR2(65);
		OFFSET NUMBER(2);
		OUTPASS VARCHAR2(4000);
		BEGIN
		OFFSET := TO_NUMBER(TO_CHAR(SYSDATE,'SS')) MOD 32 +TO_NUMBER(TO_CHAR(SYSDATE,'MM')) MOD 33;
		STRING_IN  := 'zirYqN8sK1bJ0cZwVjpUuRB3aMDoEkTxSy5eGPvLdn27AXhWgItHQ94Cm6FO#$_lf';
		STRING_OUT := '_$#ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
		OUTPASS := SUBSTR(STRING_IN,OFFSET,1);
		STRING_IN := STRING_IN||STRING_IN;
		STRING_IN := SUBSTR(STRING_IN,OFFSET,65);
		OUTPASS := OUTPASS||TRANSLATE(INPASS,
		STRING_IN,STRING_OUT);
		RETURN OUTPASS;
	}
*/
}