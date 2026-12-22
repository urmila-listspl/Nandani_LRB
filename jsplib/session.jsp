<%@page import="java.sql.*"%>
<%@page contentType="text/html;charset=UTF-8"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import="commonClasses.*"%>
<%@page import="commonClasses.dbEnginePack.*"%>
<%@page import="java.util.Date"%> 
<%@page import="java.text.SimpleDateFormat"%>

<%
	System.out.println("..........................................in session.jsp");
	response.getCharacterEncoding();
	request.getCharacterEncoding();
	request.setCharacterEncoding("UTF-8");
   
   String user=(String)request.getParameter("usm_code");
   String dt=(String)request.getParameter("dt");
   String initials=(String)request.getParameter("usm_initials");
   String localeName=(String)request.getParameter("p_locale"); 
   String helpKeyOne=(String)request.getParameter("p_helpKeyOne"); 
   String helpKeyTwo=(String)request.getParameter("p_helpKeyTwo"); 
   String version=(String)request.getParameter("usm_version");
   String patch_date=(String)request.getParameter("usm_patchdate");
   String retval = "nill";
//   System.out.println(""+session.getAttribute("p_conn")+"==="+helpKeyTwo);
   java.sql.Connection cnstr =(java.sql.Connection) session.getAttribute("p_conn");
   try
   { 
        session.setAttribute("p_user_name",user); 
       	session.setAttribute("p_user_name",user); 
		session.setAttribute("version_number",version); 
		session.setAttribute("patch_date",patch_date);
		session.setAttribute("p_login_date",dt); 
		session.setAttribute("p_usm_initials",initials); 
		session.setAttribute("p_locale",localeName); 	 		
		session.setAttribute("p_helpKeyOne",helpKeyOne); 	 		
		session.setAttribute("p_helpKeyTwo",helpKeyTwo); 	 		
		//System.out.println(" ============"+initials+"============");	
		String usr_type="select distinct usm_usrtype from users_mst_gen where usm_code='"+user+"'";
		String company="select usm_company from users_mst_gen where usm_code='"+user+"'";
		
		String usr=commonClasses.dbEnginePack.dbEngine.fetchValues(usr_type,cnstr);
		String cmpny=commonClasses.dbEnginePack.dbEngine.fetchValues(company,cnstr);
		usr_type=usr.trim();
		company=cmpny.trim();
		session.setAttribute("p_type",usr_type);
		session.setAttribute("p_cmp",company);
		
		System.out.println("==usr_type=="+usr_type);
		System.out.println("==company=="+company);
		
		/*	Deletion Of Temporary File Code Written On 30/12/2017 After Login Of User.*/
	
		String path=(String)session.getAttribute("p_path");
		String fname1=(String)session.getAttribute("p_path");
		String fname=fname1+"config/tempxml/";
		File file = new File(fname);        
		String[] myFiles;      
		String name = null;
		String words[] = null;
		String deletingDate = null;
		String date = new SimpleDateFormat("dd-MM-yyyy").format(new Date());		
		String todayWords[] = date.split("-");
		String currentDate = todayWords[2]+todayWords[1]+todayWords[0];
		if(file.isDirectory())
		{  
			myFiles = file.list();  
			for (int i=0; i<myFiles.length; i++) 
			{  
				File myFile = new File(file, myFiles[i]); 
				name  =  myFile.getName();
				words =  name.split("_");
				deletingDate = words[words.length-3];
				System.out.println(deletingDate+"...."+currentDate);
				if(!currentDate.equals(deletingDate))
					myFile.delete();
			}  
		 }  
		retval = "login";
		//System.out.println("==prgcdauthstr=="+prgcdauthstr);
  }
  catch(Exception e)
  {
	System.out.println("====Session JSP Error==="+e.toString());
	retval = "nill";
  }
%>
