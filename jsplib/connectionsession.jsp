<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="commonClasses.*"%>
<%@page import="commonClasses.dbEnginePack.*"%>

<%
  System.out.println(" in connectionsession.jsp-----------------------------------------------------------------------------------------------------------------------------");
   String path="";
   String db="";
   String us="";
   String pass="";
   String modulecd="";
   String connstr="";
   String locale="";
   String dbconnajax="";
   String fromRptPrg="P";
   String retval = "nill";
   try
   { 
	   path=(String)request.getParameter("p_path");
	   db=(String)request.getParameter("p_database");
	   modulecd=(String)request.getParameter("modulecd");
	   connstr=(String)request.getParameter("p_connstr");
	   locale=(String)request.getParameter("p_locale");
	   dbconnajax=(String)request.getParameter("connajax");
	   System.out.println("path=="+path+"user=="+us+"db=="+db+"connstr=="+connstr+"= modulecd="+modulecd);
		java.sql.Connection custplcy_cn=commonConnection.Connect(db,"custplcy","custplcy",connstr);
		String dbuserpass_qry = "select poly.convrt(dup_username) username,poly.convrt(dup_password) userpassword ";
		dbuserpass_qry =dbuserpass_qry +" from dbuserpass where upper(poly.convrt(dup_modulecode))='"+modulecd+"' ";
		PreparedStatement dbuserpass_ps=custplcy_cn.prepareStatement(dbuserpass_qry);
		ResultSet dbuserpass_rs=dbuserpass_ps.executeQuery();
		if(dbuserpass_rs.next())
		{
			us=dbuserpass_rs.getString(1);
			pass=dbuserpass_rs.getString(2);
		}
		dbuserpass_rs.close();
		dbuserpass_ps.close();
		custplcy_cn.close();
		dbconnajax=us+"/"+pass+"@"+connstr;
 System.out.println("db=="+db);
 System.out.println("us=="+us);
 System.out.println("pass=="+pass);
 System.out.println("connstr=="+connstr);
		java.sql.Connection cn=commonConnection.Connect(db,us,pass,connstr);
	   session.setAttribute("p_conn",cn);	    
	   session.setAttribute("p_path",path);
	   session.setAttribute("db_user",us);
	   session.setAttribute("p_locale",locale);
	    session.setAttribute("p_newcon",dbconnajax);
		session.setAttribute("p_fromRptPrg",fromRptPrg);
	    session.setAttribute("conn_cnt","0");	    
	retval = "connect";
    String textFile;
   }
   catch(Exception e)
   {
	System.out.println("====connectionsession JSP Error==="+e.toString());
      retval = "nill";
   }
System.out.println("retval.toString()=="+retval.toString());

%>
<%=retval.toString()%>