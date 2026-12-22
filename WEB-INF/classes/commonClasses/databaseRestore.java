package commonClasses;
import java.io.*;

public class databaseRestore
{
	static String str="Success";
	public static String importData(String p_filename,String p_user,String p_password)
	{
		try
		{
            String command = "cmd /C start imp "+p_user+"/"+p_password+" file="+p_filename;
			Runtime rt = Runtime.getRuntime();
			Process pr = rt.exec(command);
		}
		catch(Exception e)
		{
			str="failure";
			System.out.println("***************************************");
			System.out.println("Error while Data Restore\n");
			e.printStackTrace();
			System.out.println("\n***************************************");

		}
		return str;
	}
}
