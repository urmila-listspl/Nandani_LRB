package commonClasses;
import java.io.*;
public class Test
{
	static File fn,fn1;
	static FileWriter fw,fw1;
	static String str="Success";
	public static String call_bak(String fname,String path,String entryby,String user,String password)
	{
		try
		{
			 fn = new File(path+"\\bkp.bat");
             fn1 = new File(path+"\\"+fname+".log");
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
			fw1=new FileWriter(fn1);
			fw.write("exp "+user+"/"+password+" file="+path+"\\"+fname+".dmp");
			fw.write("\nlog="+path+"\\"+fname+".log");
			fw.write("\nexit");
			fw.close();
			String d=fname.substring(fname.indexOf('_')+1,fname.indexOf('_')+11);
			d=d.replaceAll("_","/");
			String t=fname.substring(fname.indexOf('_')+12,fname.length());
			t=t.replaceAll("_",":");
            fw1.write(entryby+"    "+path+"\\"+fname+".dmp    "+d+"     "+t);
            fw1.close();
            String command = "cmd /C start "+path+"\\bkp.bat ";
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
