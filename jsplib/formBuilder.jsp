<%@page contentType="text/html;charset=UTF-8"%>
<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>

<%
	response.getCharacterEncoding();
	request.getCharacterEncoding();
	request.setCharacterEncoding("UTF-8");
	String res="";
    	System.out.println(" Start formBuilder.jsp");
    	String path=(String)session.getAttribute("p_path");
    	String companyCode=(String)request.getParameter("companyCode");
    	String entryFormReq=(String)request.getParameter("entryFormReq");
    	String formatType=(String)request.getParameter("formatType");
    	String crmCode=(String)request.getParameter("crmCode");
    	String formatCode=(String)request.getParameter("formatCode");
    	String formatTitle=(String)request.getParameter("formatTitle");
    	String tableName=(String)request.getParameter("tableName");
    	
	try
    	{
    	
		Connection cn=(java.sql.Connection)session.getAttribute("p_conn");
		res = commonClasses.formBuilder.formBuildFun(cn,path,companyCode,entryFormReq,formatType,crmCode,formatCode,formatTitle,tableName);
		res = "#"+res.trim();
    		System.out.println(" End formBuilder.jsp with ="+res);
	}
	catch(Exception e)
	{
		System.out.println(e.toString());
		res=res+e.toString();
		out.println("res="+res);
	}
	System.out.println("res="+res);
%>	
<%=res%>