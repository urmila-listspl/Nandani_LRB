package commonClasses;
import java.io.*;

public class databaseBackup
{
	static String str="Success";
	public static String exportData(String path)
	{
		try
		{
            String command = "cmd /C start del ";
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
