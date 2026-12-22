<%@page contentType="text/html" pageEncoding="UTF-8"%>
<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="commonClasses.exeQuery"%>

<%
	//System.out.println("in load Data Jsp Page");
    response.getCharacterEncoding();
    String cd =(String)request.getParameter("cd");
    String fnm =(String)request.getParameter("fnm");
    String tbnm =(String)request.getParameter("tbnm");
    String fldnm=(String)request.getParameter("fldnm");
    String lovflg = (String)request.getParameter("lovflg");
    String bsurl = (String)request.getParameter("bsurl");
    String sessionid = (String)request.getParameter("sessionid");
    
    String path=(String)session.getAttribute("p_path");
    String formnm = new String();
    System.out.println("lovflg->"+lovflg+" path in loaddata.jsp "+path);
	
    if((lovflg.equals("n"))||(lovflg.equals("s"))||(lovflg.equals("su")))	
  	  formnm=path+"config//"+fnm+".xml";
    else if(lovflg.equals("t"))
  	  formnm=path+"config//TREE//"+fnm+".xml";
    else if (lovflg.equals("y"))
  	  formnm=path+"config//LOV//"+fnm+".xml";
    else
	{
  	  formnm=path+"config//"+fnm+".xml";
	 }
 
   System.out.println("lovflg->"+lovflg+" formnm in loaddata.jsp "+formnm);

    String res="";
    try
    {
        Connection cn=(Connection)session.getAttribute("p_conn");
//        CharBuffer cb ;
        
//        cb.clear();
//        res = exeQuery.fetchQuery(formnm,tbnm,fldnm,cd,cn,path,session.getId(),lovflg,bsurl);

		
        res = exeQuery.fetchQuery(formnm,tbnm,fldnm,cd,cn,path,sessionid,lovflg,bsurl);
System.out.println(" res -> "+res);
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