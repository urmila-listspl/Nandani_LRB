<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="java.io.File"%>
<%@page import="java.io.FileWriter"%>
<%@page import="java.io.FileReader"%>
<%@page import="commonClasses.exeQuery"%>
<%@page import="commonClasses.dbEnginePack.*"%>

<%
System.out.println("**************");
	String path=(String)session.getAttribute("p_path");
	String fname =(String)request.getParameter("filenm");
	fname = path + "//" + fname;
	String retstr = "#N";
System.out.println("**************"+fname);
	try
	{
		File fn = new File(fname);
		boolean ifpresent = fn.exists();
		if(ifpresent)
		{
			retstr = "#Y";
		}
		else
			retstr = "#N";
        }
        catch(Exception e)
	{
		System.out.println("Error In File Existance:======="+e.toString());
		retstr = "#N";
        }
%>	
<%=retstr.toString()%>