<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@page import="java.sql.*" %>
<%@page import="java.io.File" %>
<%@page import="CBSPASSPKG.*"%>
 
   
<%
   	System.out.println("................In CheckUserAndPassword.jsp Page..............................");
   	int flag = Integer.parseInt(request.getParameter("uspass_flag"));
System.out.println("flag =="+flag);

	String value = request.getParameter("val");
System.out.println("value =="+value);	
	int cnt = 0 , stflg = 0;
	String res = "",status = "",usernm="",dblink="";
	String ed = "";
	String ispass = "";
	String query = null;
	Connection st_mail = (Connection)session.getAttribute("p_conn");
	PreparedStatement ps = null , ps1 = null , ps2 = null;
	ResultSet rs = null , rs1 = null , rs2 = null;
	
	try
	{
		//validation for user
		if(flag == 1)
		{
			query = "select count(1) from users_mst_gen where usm_code = '"+value+"' ";//check user is present or not
			ps = st_mail.prepareStatement(query);
			rs = ps.executeQuery();
		    if(rs.next())
			{
			   cnt = rs.getInt(1);
			   if(cnt == 1)
			   {
			   		query = "select nvl(usm_status , '*')  from users_mst_gen where usm_code = '"+value+"'  "; // check status of the user
					ps1 = st_mail.prepareStatement(query);
					rs1 = ps1.executeQuery();
					if(rs1.next())
					{
						status = rs1.getString(1);
						if(!status.equals("*"))
						{
							if(status.equals("C"))
							   res = "1";
							else if(status.equals("CC"))
							   res = "2";
							else if(status.equals("I"))
							{
							   res = "0"; 	
							   stflg = 1;   
							}
						}
						else if(status.equals("*"))
						{
							res = "3";
						}	   
					}
					
					if(ps1 != null)
					ps1.close();
					if(rs1 != null)
					rs1.close();
					
					if(stflg == 1)
					{
					
					    query = "select nvl(dbd_user , '*'), nvl(dbd_dblink , '*') from dbdrivers where dbd_driverid = (select qrybddef_dbdriver from qurybuilddefhdr where qrybddef_tablecode = 'USERSMSTR') "; // fetch username nad dblink of usersmstr table
						ps1 = st_mail.prepareStatement(query);
						rs1 = ps1.executeQuery();
						if(rs1.next())
						{
							if(!((rs1.getString(1)).equals("*")))
							usernm = rs1.getString(1) + ".";
							if(!((rs1.getString(2)).equals("*")))
							dblink = "@" + rs1.getString(2);
						}			
						
						if(ps1 != null)
						ps1.close();
						if(rs1 != null)
						rs1.close();
					
						
						query = "select nvl(usm_enbordsb,'*') from "+usernm+"usersmstr"+dblink+" where usm_code = '"+value+"' "; //fetch status of user from usersmstr table
						ps1 = st_mail.prepareStatement(query);
						rs1 = ps1.executeQuery();
						if(rs1.next())
						{
							ed = rs1.getString(1);
							if(ed.equals("D"))
							{
								 ps2 = st_mail.prepareStatement("update users_mst_gen set usm_status = 'CC' where usm_code = '"+value+"' ");//and update if user is disabled in usersmstr table
								 ps2.executeUpdate();
								 st_mail.commit();
								 res = "2";
							}
							
						}
					
						if(ps1 != null)
						ps1.close();
						if(rs1 != null)
						rs1.close();
						if(ps2 != null)
						ps2.close();
					}
					
			   }
			   else if(cnt == 0)
			   {
			   		res = "4";
			   }
			
			}
		}
		if(flag == 2) //validation for password
		{
		    String usercd = request.getParameter("uscode");
			ed = CBSPASS.validatepass("U",usercd,value);
			System.out.println("Status:-"+ed);
			if(ed.equals("F"))
				res = "1";
			if(ed.equals("T"))
				res = "2";
		}
		
	}
	catch(Exception e)
	{
		res = "5";
		e.printStackTrace();
	}
	finally
	{
		if(ps != null)
		ps.close();
		if(rs != null)
		rs.close();
	}   


out.println(res);   

%>


    
    