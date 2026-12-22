<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="commonClasses.*"%>

<%
   String uomval =(String)request.getParameter("uom");
   String jspflg =(String)request.getParameter("jspflg");
   String retval = "nill";
   String uomqrystr = "nill";
   java.sql.Connection cnstr =(java.sql.Connection) session.getAttribute("p_conn");
   
   try
   { 
   	if(jspflg.equals("IRA"))
   	{
		uomqrystr = " select nvl(uom_isrealallow,'Y') uom_isrealallow"+
				      " from uom_prm_gen "+
				      " where  uom_shrtunit = '"+ uomval+"'";
	}
	
	String res=commonClasses.dbEnginePack.dbEngine.fetchValues(uomqrystr,cnstr);
	res = res.trim();
	if ((res.toUpperCase()).indexOf("EXCEPTION")!=-1)
	    res="nill";
	retval = "#" + res;
	System.out.println("======="+retval);
  }
  catch(Exception e)
  {
	System.out.println("====Separate Validation Function JSP Error==="+e.toString());
	retval = "#nill";
  }
%>
<%=retval.toString()%>