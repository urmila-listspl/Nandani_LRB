<%@page import="commonClasses.*"%>
<%! String r="";%>
<%
		String filename=request.getParameter("filename");
		String user=request.getParameter("user");
		String password=request.getParameter("password");
		r=databaseBackup.exportData(filename,user,password);
%>			
<%=r %>