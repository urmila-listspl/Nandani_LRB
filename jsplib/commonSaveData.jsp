<%@page contentType="text/html;charset=UTF-8"%>
<%@page import="java.sql.*"%>
<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import= "java.lang.Integer"%>

<%@page import="java.util.Date"%>;
<%@page import="java.text.DateFormat"%>;
<%@page import="java.text.SimpleDateFormat"%>

<%! String strVal="Success";
String val_success = "Y";
String queryStr="";
int iCnt=0;
%>
<html>
<head>
<title>Common Save Data</title>
<script src="../jslib/commonLibrary.js"></script>
</head>
	<body onLoad="">
		<table>
<%
//System.out.println("**************");

	response.getCharacterEncoding();
	request.getCharacterEncoding();
	request.setCharacterEncoding("UTF-8");

	Connection cn=(Connection)session.getAttribute("p_conn");

	String formnm = new String();
	String res = new String();
	String errstr = new String();
	
	String tableNm=new String();
	

	
/*	Enumeration en = request.getParameterNames();
        
        while (en.hasMoreElements()) {
            
            String paramName = (String) en.nextElement();
            System.out.println(" "+paramName + " = " + request.getParameter(paramName));
        }	*/
	
// start consolidation decleartion

	String current_year="";

//	String all_str =new String(request.getParameter("hid_all_str").getBytes("ISO-8859-1"),"UTF-8");
	String path=(String)session.getAttribute("p_path");
	String all_str =(String) request.getParameter("hid_all_str");
	String hid_saveWith =(String) request.getParameter("hid_saveWith");
	String recordStatus =(String) request.getParameter("recordStatus");
//  System.out.println(" all_str : "+all_str+"====");
//  System.out.println(" hid_saveWith : "+hid_saveWith);
	//if(!recordStatus.equals("null"))
	{
		String main_str[] = all_str.split("###");
		strVal="Success";
	
		PreparedStatement ps;
		System.out.println("  ******** In commonSaveData JSP ******\n");
		cn.setAutoCommit(false);
	
	//   delete tempxml start
		try
		{
			File flist = new File(path + "//config//tempxml");
			String files[] = flist.list();
			for(int i=0;i<files.length;i++)
			{
			 if(files[i].indexOf(session.getId())!=-1)
			  {
				   File temp=new File(path+"/config/tempxml/"+files[i]);
	//			   System.out.println(path+"//config//tempxml//"+files[i]);
				   temp.delete();
			  }
			}
		}
		catch(Exception e)
		{
			System.out.println("Error In delete tempxml :======="+e.toString());
		}
	//   delete tempxml end
		try
		{
			val_success = "Y";
			for(int queryCnt=0;queryCnt<main_str.length;queryCnt++)
			{
				   System.out.println("queryCnt="+queryCnt);		
				   queryStr=main_str[queryCnt];
				   queryStr=queryStr.trim();
				   //System.out.println(queryStr.length() +"===="+queryStr.equals(null)+"==="+queryStr.equals(""));
				   if( !(queryStr.length()== 0 || queryStr.equals(null) || queryStr.equals("")))
				   {
					   System.out.println(" main_str[queryCnt] = "+main_str[queryCnt]);		
					   try
					   {
							queryStr=queryStr.replaceAll("###","");
					   }
					   catch(Exception e){}
					  // System.out.println("queryStr="+queryStr);
					   ps=cn.prepareStatement(queryStr);
					   ps.executeUpdate();
					 //   System.out.println("-----------after execute qry queryStr-------------------");
				  }
			}
		}
		catch(Exception e)
		{
					System.out.println(" ERROR--In commonSaveData jsp :======="+e.toString());
					errstr = errstr + e.toString();
				   if(errstr.indexOf("ArrayIndexOutOfBounds")==-1)
					{
					   val_success = "N";
					}
					if(errstr.indexOf("java.lang.NullPointerException")==-1)
					{
					   val_success = "N";
					}
					if(errstr.indexOf("java.sql.SQLException")!=-1)
					{
					   val_success = "N";
					}
		}
		// start modification tracce
		//System.out.println("val_success "+val_success);
		if(val_success.equals("Y"))
		{
			try
			{
				String modtrace_all_str =(String) request.getParameter("modtrace_gen");
				if(!modtrace_all_str.equals("null"))
				{
					String modtrace_main_str[] = modtrace_all_str.split("###");
					for(int queryCnt=0;queryCnt<modtrace_main_str.length;queryCnt++)
					{
						   System.out.println("queryCnt="+queryCnt);		
			
						   queryStr=modtrace_main_str[queryCnt];
						   queryStr=queryStr.trim();
						   //System.out.println(queryStr.length() +"===="+queryStr.equals(null)+"==="+queryStr.equals(""));
						   if( !(queryStr.length()== 0 || queryStr.equals(null) || queryStr.equals("")))
						   {
							   System.out.println(" modtrace_main_str[queryCnt] = "+modtrace_main_str[queryCnt]);		
							   try
							   {
									queryStr=queryStr.replaceAll("###","");
							   }
							   catch(Exception e){}
							  // System.out.println("queryStr="+queryStr);
							   ps=cn.prepareStatement(queryStr);
							   ps.executeUpdate();
						  }
					}
				}
			}
			catch(Exception e)
			{
						System.out.println(" ERROR--In modtrace commonSaveData jsp :======="+e.toString());
			}
		}	
		if(val_success.equals("Y"))
		{
			cn.commit();
			res=errstr ;
			System.out.println("  ******** Record Commited ******\n"+res);
		}
		else if(val_success.equals("N"))
		{
		   cn.rollback();
		   res=errstr;
		   System.out.println("  ******** Record Rollback ******\n"+res);
		}
		else
		{
			System.out.println("  ******** Other Exception ******\n val_success"+val_success);
		}
		
		
		if(val_success.equals("Y"))
		{
			cn.commit();	
		}
		try
		{
			if(!val_success.equals("Y"))
			{
				/*String fname = (String)request.getParameter("hid_saveall_str");
				fname = path + "/config/tempxml/"+fname ;
				File fn1 = new File(fname);
				FileWriter fw=new FileWriter(fn1);
				fw.write(val_success+"$");*/
				String estr[] = errstr.split("#");
				Date date = new Date();
				SimpleDateFormat sdfdate = new SimpleDateFormat("dd/MM/yyyy");
				SimpleDateFormat sdftime = new SimpleDateFormat("hh:mm:ss a");
				String formattedDate = sdfdate.format(date);
				String formattedTime = sdftime.format(date);
				String statement1="";
				String statement2="";
				String statement3="";
				queryStr=queryStr.replaceAll("'","''");
				if(queryStr.length()<4000)
				{
					statement1=queryStr;
				}
				else if(queryStr.length()<8000)
				{
					statement1=queryStr.substring(0,3999);
					statement2=queryStr.substring(3999);
				}
				else 
				{
					statement1=queryStr.substring(0,3999);
					statement2=queryStr.substring(3999,3999);
					statement3=queryStr.substring(7999);
				}
				//System.out.println(" queryStr "+queryStr);
				hid_saveWith="Error In Save Record, Other Details View ErrorLog. Error : ";
				for(int e=0;e<estr.length;e++)
				{
					String jspName=request.getParameter("docUrl");
					jspName=jspName.substring(jspName.lastIndexOf("/")+1);
					String frm_name=request.getParameter("frmtitle");
					String entryby=request.getParameter("entryby");
					String insertStatement="insert into errorlog (erl_entryno,erl_jspname,erl_title,erl_msg";
					insertStatement=insertStatement+" ,erl_statement1, erl_statement2, erl_statement3";
					insertStatement=insertStatement+" ,erl_entby,erl_entdt,erl_enttime)";
					insertStatement=insertStatement+"values(errorlog_seq.nextval,'"+jspName+"','"+frm_name+"','"+estr[e]+"'";
					insertStatement=insertStatement+",'"+statement1+"','"+statement2+"',"+"'"+statement3+"'";
					insertStatement=insertStatement+",'"+entryby+"',to_date('"+formattedDate+"','dd/mm/yyyy'),'"+formattedTime+"')";

					//System.out.println(" insertStatement= "+insertStatement);
				    PreparedStatement psIns=cn.prepareStatement(insertStatement);
					psIns.executeUpdate();
					cn.commit();
					hid_saveWith=hid_saveWith+estr[e];
				}
			}
		 }
		catch(Exception e)
		{
			val_success = "N";
			System.out.println("Error In File Creation:======="+e.toString());
		}
		System.out.println("val_success :"+val_success+" recordStatus : "+hid_saveWith);
	}
	session.setAttribute("recordStatus",hid_saveWith);
%>
	<tr>
		<td>
		   <input id="docUrl" name="docUrl" type="hidden" value="<%=request.getParameter("docUrl")%>"/>
		   <input id="callUrl" name="callUrl" type="hidden" value="<%=request.getParameter("callUrl")%>"/>
		   <input id="callProc" name="callProc" type="hidden" value="<%=request.getParameter("callProc")%>"/>
		</td>
	</tr>
	</table>
  </body>
</html>
<script type="text/javascript">
<%
   if(val_success.equals("Y"))
   {
%>
	var extraCallUrl=document.getElementById("callUrl").value;
	if(!isBlank(extraCallUrl))
	{
		callAjax(extraCallUrl);
	}
	var extraCallProc=document.getElementById("callProc").value;
	if(!isBlank(extraCallProc))
	{
		call_ajax(extraCallProc);
	}
<%
	}
%>
	var url=document.getElementById("docUrl").value;
	location.replace(url);
</script>
