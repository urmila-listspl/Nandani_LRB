<%@page contentType="text/html"%>
<%@page pageEncoding="UTF-8"%>
<%@page import="java.sql.*"%>
<%@page import="java.io.*"%>
<%@page import="java.util.*"%>
<%@page import= "java.lang.Integer"%>
<%@page import="java.io.File"%>
<%@page import="java.io.FileWriter"%>
<%@page import="java.io.FileReader"%>
<%@page import="org.apache.commons.digester.*" %>
<%@page import="org.apache.commons.digester.xmlrules.*" %>
<%@page import="org.apache.commons.digester.parser.*" %>
<%@page import="org.apache.commons.collections.*" %>
<%@page import="org.apache.commons.*" %>
<%@page import="org.apache.jsp.*" %>

<SCRIPT LANGUAGE="JavaScript">
function doOnLoad()
{
document.getElementById("processing_txt").focus();
}
function doOnChange()
{
document.getElementById("processing_txt").value=<%=strVal%>;
}
</script>
<%! String strVal="Success";
int iCnt=0;%>
<html>
		<body onLoad="doOnLoad()">
			<table>
<%
//System.out.println("**************");
	String path=(String)session.getAttribute("p_path");
	String formnm = new String();
	String res = new String();
	String errstr = new String();
	String val_success = new String();
	val_success = "Y";

	String all_str = request.getParameter("hid_all_str");
/*
	String savexml[] = all_str.split("$");
	all_str = savexml[0];

	String xmlname = savexml[1];
*/
System.out.println("--all_str--"+all_str);
	String main_str[] = all_str.split("#");

	String qry_str = new String();
	String gen_str = new String();
	gen_str = "nill";
	strVal="Success";

	Connection cn=(Connection)session.getAttribute("p_conn");
	PreparedStatement ps;
	System.out.println("1  ******** In SaveData JSP ******\n");
	cn.setAutoCommit(false);
//System.out.println("--main_str--"+main_str);
//   delete tempxml start
	try
	{
		File flist = new File(path + "//config//tempxml");
		String files[] = flist.list();
		for(int i=0;i<files.length;i++)
		{
		 if(files[i].indexOf(session.getId())!=-1)
		  {
			   File temp=new File(path+"//config//tempxml//"+files[i]);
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
//   modification trace code start
try
{
	PreparedStatement ms;
	String modtrace_str = request.getParameter("modtrace_gen");
	String mod_str[] = modtrace_str.split("~");
	for(int modtrace_rec=0;modtrace_rec<mod_str.length;modtrace_rec++)
	{
//System.out.println("--modification trace string--"+mod_str[modtrace_rec]);
		ms=cn.prepareStatement(mod_str[modtrace_rec]);
		ms.executeUpdate();
		ms.close();
	}
}
catch(Exception e)
{
//		System.out.println("modification trace ERROR--In SaveData jsp :======="+e.toString());
}

	
//   modification trace code end

//System.out.println("--main_str--"+main_str);
	for(int mst=0;mst<main_str.length;mst++)
	{
//System.out.println(mst+"--main_str[mst]--"+main_str[mst]);
		String tbl_str[]=main_str[mst].split(",");
		try
		{
//System.out.println("Length:========="+tbl_str.length);
			for(int i=0;i<tbl_str.length;i++)
			{
strVal=tbl_str[i];
iCnt=i;
//System.out.println("Table Name "+strVal);			
%>
				<tr>
					<td>
						<input id="a_"+"<%=iCnt%>" name="a_"+"<%=iCnt%>" type="text" width="700px" value=<%=strVal%> />				
					</td>
				</tr>
<%
//System.out.println("second loop counter-----------"+i);			
				String convNull = (String) main_str[mst];
				if (convNull.length() == 0)
					convNull="nill";
//System.out.println("convNull :=========="+convNull);
				if(mst == 0)
				{
					if(!convNull.equals("nill"))
					{
						if(tbl_str[i].indexOf("hid_seq_") == -1)
						{
							qry_str = request.getParameter(tbl_str[i]);
							if(!(qry_str.equals("null") || qry_str.equals("nill")))
							{
	System.out.println("Master Save :=========="+qry_str);
								try
								{
									ps=cn.prepareStatement(qry_str);
	//System.out.println("Master Save :==========11-----"+qry_str);
									
									ps.executeUpdate();
									ps.close();
									//break;
								}
								catch(Exception e)
								{
									val_success = "N";
		        					        System.out.println("ERROR in mainqry execute--"+e);
							                errstr = errstr + "#" + e.toString();
							                break;
		        				        }
							}
						}
						else
						{
							String req_seqstr = (String) request.getParameter(tbl_str[i]);
							if(!req_seqstr.equals("nill"))
							{
								gen_str = gen_str + req_seqstr;
							}
						}
					}
				}
				else
				{
					String req_str = request.getParameter(tbl_str[i]);
//	System.out.println("req_str======= "+req_str);				
					String tb_nm = tbl_str[i].substring(4,tbl_str[i].length());
					if (tb_nm.indexOf('`')!=-1)
					{
						tb_nm=tb_nm.substring(0,tb_nm.length()-2);
					}
	                                req_str=req_str+"~~~";
					String dui_main[]=req_str.split("~");
//	System.out.println("tb_nm========= "+tb_nm+"===dui_main.length==="+dui_main.length);	
	
                                      for(int iud=0;iud<dui_main.length;iud++)
                                      {
//	System.out.println("iud========= "+iud);
                                        if(iud==2)
					if(!dui_main[2].equals("nill"))// && dui_main[2].indexOf('}')!=-1)
					{		
//	System.out.println("dui_main[2]========= "+dui_main[2]);
						String fld_dt2[] = dui_main[2].split("}");
						for(int s=0;s<fld_dt2.length;s++)
						{
							String whereCond = fld_dt2[s].replaceAll("=null"," is null ");
							qry_str = "delete from "+tb_nm+" where "+whereCond;
	System.out.println("Delete:===== " + qry_str);
							ps=cn.prepareStatement(qry_str);
							ps.executeUpdate();
							ps.close();
						}
					}

                                        if(iud==0)
                                        {
		System.out.println("dui_main[0]========= "+dui_main[0]);				
						if(!dui_main[0].equals("nill"))// && dui_main[0].indexOf('#')!=-1)
						{
							String fld_dt[] = dui_main[0].split("#");
							String data_str[] = fld_dt[1].split("}");
							for(int k=0;k<data_str.length;k++)
							{
								String in_st = data_str[k];
								qry_str = "insert into "+tb_nm+" ( "+fld_dt[0]+" ) values ( "+in_st+" )";
		System.out.println("Insert:===== " + qry_str);
								ps=cn.prepareStatement(qry_str);
								ps.executeUpdate();
								ps.close();
							}
						}
					}

                                        if(iud==1)
					if(!dui_main[1].equals("nill"))// && dui_main[1].indexOf('}')!=-1)
					{
	//System.out.println("dui_main[1]========= "+dui_main[1]);				
						String fld_dt1[] = dui_main[1].split("}");
						for(int s=0;s<fld_dt1.length;s++)
						{
							String data_str1[] = fld_dt1[s].split(">");	
							String dStr = data_str1[0];
							String whereCond = data_str1[1].replaceAll("=null"," is null ");
							qry_str = "update "+tb_nm+" set "+dStr+" where "+whereCond;
	System.out.println("Update:===== " + qry_str);
							ps=cn.prepareStatement(qry_str);
							ps.executeUpdate();
							ps.close();
						}
					}
				    }
					
				}
			}
		}
		catch(Exception e)
		{
		        System.out.println("ERROR--In SaveData jsp :======="+e.toString());
		        errstr = errstr + "#" + e.toString();
		        if(errstr.indexOf("ArrayIndexOutOfBounds")==-1)
		        {
		           val_success = "N";
		           break;
		        }
		        continue;
		}
	}
	if(val_success.equals("Y"))
	{
		cn.commit();	
		res = gen_str ;
		System.out.println("  ******** Record Commited ******\n"+res);
	}
	else if(val_success.equals("N"))
	{
		cn.rollback();	
		res = gen_str;
		System.out.println("  ******** Record Rollback ******\n"+res);
	}
	
	String updateauthstr = "NIL";
	try
	{
		updateauthstr = request.getParameter("hid_updateauthstr");

		if (updateauthstr.equals("null"))
		{
			updateauthstr = "NIL";
		}
	}
	catch(Exception e)
	{
		updateauthstr = "NIL";
	}
	
	try
	{
	System.out.println("=====Authority String======"+updateauthstr);			
		if(!updateauthstr.equals("NIL"))
		{
			int auth_indx = updateauthstr.indexOf("#");
			if(auth_indx != -1)
			{
				String auth_str[] = updateauthstr.split("#");
				for(int a=0;a<auth_str.length;a++)			
				{
	System.out.println("=====Authority String======"+auth_str[a]);			
					ps=cn.prepareStatement(auth_str[a]);
					ps.executeUpdate();
					ps.close();
				}
			}
			else
			{
	System.out.println("=====Authority String======"+updateauthstr);			
				ps=cn.prepareStatement(updateauthstr);
				ps.executeUpdate();
				ps.close();
			}
		}
	}
	catch(Exception e)
	{
		System.out.println("==========Exception Occuring For Auth String========\n"+e.toString());
	        errstr = errstr + "#" + e.toString();
	}
	if(val_success.equals("Y"))
	{
		cn.commit();	
		System.out.println("  ******** AFTER FINAL COMMIT ******\n");
	}

	try
	{
		String fname = (String)request.getParameter("hid_saveall_str");
		fname = path + "//config//tempxml//"+fname ;
		File fn = new File(fname);
		boolean ifpresent = fn.exists();
		boolean ifdeleted ;
		while(ifpresent)
		{
			ifdeleted = fn.delete();
			if(!ifdeleted)
			{
				ifpresent = fn.exists();
			}
			else
			{
				break;
			}
		}

		File fn1 = new File(fname);
		FileWriter fw=new FileWriter(fn1);

		fw.write("<result>");
		fw.write("\n<success>"+val_success+"</success>");
		String estr[] = errstr.split("#");
	    fw.write("\n<error>");
		for(int e=1;e<estr.length;e++)
		{
			fw.write("\n<message id = "+"'"+e+"'"+">"+estr[e]+"</message>");
		}
		fw.write("\n</error>");
		fw.write("\n<resp>"+res+"</resp>");
		fw.write("\n</result>");
		fw.close();
        }
    catch(Exception e)
	{
	    val_success = "N";
		System.out.println("Error In File Creation:======="+e.toString());
    }
%>
			</table>
	 </body>
</html>

