<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="commonClasses.Get_Confvalue"%>
<%@page import="commonClasses.*"%>

<%
System.out.println(" In Get Configurr JSP -> ");
    String fn_module =(String)request.getParameter("fn_module");
    String fn_varname =(String)request.getParameter("fn_varname");
  
 //   String fn_backlog = (String)request.getParameter("fn_backlog");

    System.out.println(" fn_varname -> "+fn_varname);
    String res="";
    try
    {
        Connection conn=(Connection)session.getAttribute("p_conn");
		System.out.println(" Before Calling conn -> "+conn);		
        res = Get_Confvalue.Parameter(fn_module,fn_varname,conn);
		System.out.println(" After Calling Get_Confvalue res -> "+res);
      }
    catch(Exception e)
    {
        System.out.println(e.toString());
	}		
%>	
<%=res%>