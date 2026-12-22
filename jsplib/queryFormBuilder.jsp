<%@page contentType="text/html;charset=UTF-8"%>
<%@page import="java.awt.Desktop"%>
<%@page import="java.net.*"%>
<%@page import="java.applet.Applet"%>
<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="java.lang.*"%>
<%@page import="java.math.*"%>
<html>
<head>
<title>Query Form Builder</title>
</head>
	<body onLoad="">
		<table>
<%

	System.out.println(" start queryFormBuilder.jsp  ");
	response.getCharacterEncoding();
	response.setCharacterEncoding("UTF-8");
	String res="Sucess";
	String excelFileName="";
	String path=(String)session.getAttribute("p_path");
   	String module=(String)request.getParameter("module");
   	String queryCode=(String)request.getParameter("queryCode");
	try
	{
		Connection cn=(java.sql.Connection)session.getAttribute("p_conn");
		res=commonClasses.queryFormBuilder.queryFormBuildFun(cn,path,queryCode,module);
	}
	catch(Exception e)
	{
		System.out.println(e.toString());
		res="Error";
	}
	System.out.println(" end queryFormBuilder.jsp  ");
%>	

<%="#"+res%>