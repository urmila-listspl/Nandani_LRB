<%@ page contentType="text/html; charset=iso-8859-1" language="java" import="java.sql.*" errorPage="" %>
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<script src="jslib/library.js"></script>

<%!
%>
<%
	String userCode = request.getParameter("usercode");
	String queryResult = new String();
	Connection conn = (Connection)session.getAttribute("p_conn");
	String qry = "select usm_initials,usm_code,usm_password, "+
						"usm_dflttimezone,usm_lasttimezone,usm_asktimezone, "+
						"usm_userstatus,usm_langlocale "+
				  "from users_mst_gen "+
				  "where usm_code = '"+userCode+"'";
	System.out.println("Query "+qry);
	queryResult = dbEngine.fetchValues(qry,conn);
System.out.println(queryResult);
%>