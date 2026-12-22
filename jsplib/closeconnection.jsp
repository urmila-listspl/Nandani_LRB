<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%
    System.out.println("====closeconnection.jsp ===");
	try
	{
		if(!session.isNew())
		{
			java.sql.Connection cnstr =(java.sql.Connection) session.getAttribute("p_conn");
			cnstr.close();
			session.removeAttribute("p_path");
			session.removeAttribute("p_conn");
			session.removeAttribute("p_locale");
			session.removeAttribute("db_user");
			session.removeAttribute("p_newcon");
		}
   }
   catch(Exception e)
   {
	 System.out.println("====closeconnection JSP Error==="+e.toString());
  }
%>
