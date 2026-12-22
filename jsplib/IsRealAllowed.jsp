<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="commonClasses.*"%>

<%
   String uomval =(String)request.getParameter("uom");
   String retval = "nill";
   java.sql.Connection cnstr =(java.sql.Connection) session.getAttribute("p_conn");
   
   try
   { 
	String uomqrystr = " select nvl(uom_isrealallow,'Y') uom_isrealallow"+
			      " from uom_prm_gen "+
			      " where  uom_shrtunit = "+ uomval;
		String res=commonClasses.dbEnginePack.dbEngine.fetchValues(uomqrystr,cnstr);
		res = res.trim();
		if ((res.toUpperCase()).indexOf("EXCEPTION")!=-1)
		    res="nill";
		retval = "#" + res;
  }
  catch(Exception e)
  {
	System.out.println("====Session JSP Error==="+e.toString());
	retval = "#nill";
  }
%>
<%=retval.toString()%>