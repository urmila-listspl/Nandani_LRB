<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="commonClasses.QueryBuilder"%>

<%

    String qryCode=(String)request.getParameter("qCode");
    String bsurl = (String)request.getParameter("bsurl");
    String QorR = (String)request.getParameter("qrFlag");
    String path=(String)session.getAttribute("p_path");
    String module_name=(String)request.getParameter("module");
   // System.out.println("qryCode---"+qryCode+"bsurl---"+bsurl+"path---"+path);
    String formnm = new String();

    String res="";
    try
    {
        Connection cn=(Connection)session.getAttribute("p_conn");
        
        res = QueryBuilder.fetchBuildQry(module_name,qryCode,QorR,cn,path,session.getId(),bsurl);
	//System.out.println(" res in loadQry.jsp--> "+res);
       	res = "#"+res.trim();
    }
    catch(Exception e)
    {
        System.out.println(e.toString());
	res=res+e.toString();
    }
%>
<%=res.toString()%>
