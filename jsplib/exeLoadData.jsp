<%@page contentType="text/html;charset=UTF-8"%>
<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="commonClasses.exeQuery"%>

<%
	response.getCharacterEncoding();
	request.getCharacterEncoding();
	request.setCharacterEncoding("UTF-8");
    System.out.println("#####################in exeLoadData.jsp");
    String fname =(String)request.getParameter("fname");
    String tbnm =(String)request.getParameter("tbnm");
    String fldnm =(String)request.getParameter("fldnm");
    String lovflg = (String)request.getParameter("lovflg");
    String bsurl = (String)request.getParameter("bsurl");
    String sessionid = (String)request.getParameter("sessionid");
    String tableType=(String)request.getParameter("tableType");
    String queryString=request.getParameter("queryString");
    String path=(String)session.getAttribute("p_path");
    String argListAry[] = new String[9];
    String formnm = new String();
	
    if((lovflg.equals("n"))||(lovflg.equals("s"))||(lovflg.equals("su")))	
  	  formnm=path+"config//"+fname+".xml";
    else if(lovflg.equals("t"))
  	  formnm=path+"config//TREE//"+fname+".xml";
    else if (lovflg.equals("y"))
  	  formnm=path+"config//LOV//"+fname+".xml";
    else
	{
  	  formnm=path+"config//"+fname+".xml";
	}
    String res="";
    if (queryString.indexOf("~")!=-1)
    {
      queryString=queryString.replaceAll("~","=");
    }
	if (queryString.indexOf("#")!=-1)
    {
      queryString=queryString.replaceAll("#","+");
    }
	if (queryString.indexOf(":")!=-1)
    {
      queryString=queryString.replaceAll(":","%");
    }
    if (queryString.indexOf("@")!=-1)
    {
      queryString=queryString.replaceAll("@","+");
    }
  
	System.out.println("queryString=="+queryString);

	try
    {

	Connection cn=null;
	String fromRptPrg=(String)session.getAttribute("p_fromRptPrg");
	
	if(fromRptPrg=="R")
	{
	cn =(java.sql.Connection)session.getAttribute("p_conn");
	}else
	{	
	String newConn=(String)session.getAttribute("p_newcon");
	cn=DriverManager.getConnection("jdbc:oracle:thin:"+newConn);
	}
	//	cn =(java.sql.Connection)session.getAttribute("p_conn");
	/*}else
	{
	
	System.out.println("New Connection is:----"+newConn);
		try
		{
		//cn=DriverManager.getConnection("jdbc:oracle:thin:"+newConn);
		cn =(java.sql.Connection)session.getAttribute("p_conn");
		}catch(Exception er)
		{
		System.out.println("Conn with err...");		
		}		
	}*/
	
    argListAry[0]=fldnm;
	argListAry[1]=path;
	argListAry[2]=tbnm;
	argListAry[3]=sessionid;
	argListAry[4]=bsurl;
	argListAry[5]=queryString;
	argListAry[6]=tableType;
	argListAry[7]="";
	argListAry[8]=lovflg;
	//System.out.println("fldnm="+fldnm+"path="+path+"tbnm="+tbnm);
	//System.out.println("sessionid="+sessionid+"bsurl="+bsurl);
	//System.out.println("tableType="+tableType+"lovflg="+lovflg);
	//System.out.println("queryString="+queryString);
	//System.out.println("argListAry="+argListAry);
	res = exeQuery.createXML(argListAry,cn);
	//System.out.println(" ==========res -> "+res);
	application.log(res);
	res = "#"+res.trim();
	
		if(fromRptPrg=="P")
		{
			cn.close();
			cn=null;
		}
    }
    catch(Exception e)
    {
        System.out.println(e.toString());
        res=res+e.toString();
        application.log(res);
    }	
	System.out.println("res="+res);
%>	
<%=res%>