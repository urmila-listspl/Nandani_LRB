package commonClasses;
import java.io.*;

public class databaseBackup
{
	static String str="Success";
	public static String exportData(String p_filename,String p_user,String p_password)
	{
		try
		{
            String command = "cmd /C start exp "+p_user+"/"+p_password+" file="+p_filename;
		System.out.println(" command== "+command);
			Runtime rt = Runtime.getRuntime();
			Process pr = rt.exec(command);
		}
		catch(Exception e)
		{
			str="failure";
			e.printStackTrace();
		}
		return str;
	}
}
