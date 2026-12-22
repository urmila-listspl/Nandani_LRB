<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="commanClasses.createLov"%>

<%
    String sessionid = (String)request.getParameter("sessionid");
    String path = (String)request.getParameter("path");
    String module=(String)request.getParameter("module");
    String formName =(String)request.getParameter("formName");
    String path1=(String)session.getAttribute("p_path");
    
    String res ="";
//System.out.println(" path  -> "+path);
//System.out.println(" module  -> "+module);
//System.out.println(" formName  -> "+formName);
//System.out.println(" path1  -> "+path1);
    
    try
    {
        Connection cn=(Connection)session.getAttribute("p_conn");
        res = createLov.createXml(cn,path1,module,formName);
//System.out.println(" res -> "+res);
application.log(res);
       	res = "#"+res.trim();
    }
    catch(Exception e)
    {
        System.out.println(e.toString());
        	res=res+e.toString();
        	application.log(res);
    }		
%>	
<%=res.toString()%>