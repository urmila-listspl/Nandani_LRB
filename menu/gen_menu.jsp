<%
session.setAttribute("recordStatus","");
%>
<html>
	<head>
		<title>Preview</title>
		<link href="../csslib/css/bootstrap.css" rel="stylesheet">		
		<link rel="stylesheet" href="../csslib/css/jquery-ui2.css">	
		<script type="text/javascript" src="../jslib/jquery-1.9.1.js"></script>
		<script type="text/javascript" src="../jslib/jquery.min.js"></script>
		<script type="text/javascript" src="../jslib/jquery-ui.min.js"></script>
		<script src="../jslib/new/jquery-1.10.2.js"></script>
		<script src="../jslib/new/jquery-ui.js"></script>
		<script src="../jslib/commonLibrary.js"></script>
		<script src="../jslib/commonAuth.js"></script>
		<script type="text/javascript" language="JavaScript1.2" src="Resource/js/stmenu.js"></script>
		<script type="text/javascript" language="JavaScript1.2"></script>
		<script src="../jslib/new/bootstrap-dropdown.js"></script>
<style type="text/css">
	.style1 {
		font-family: Arial, Helvetica, sans-serif;
		font-size: 16px;
	}
	.style2 {font-size: 16px}
	.style3 {
		font-family: Arial, Helvetica, sans-serif;
		font-size: 24px;
		color: #FF0000;
	}
	.style4 {font-family: Arial, Helvetica, sans-serif}
</style>
	</head>
	<body bgcolor="#E3EFFF" leftmargin="5" topmargin="5" style="height:100px;width:400px">
	<div id="menuObj"></div>
		<script>
			$(function() {
			$( "#accordion" ).accordion();
			});
		</script>
		<script type="text/javascript" language="JavaScript1.2">
			/*function displayVersionNumber()
			{
			   var qry = "select sch_varvalue from configurations_prm_gen where sch_varcode = 'CURRENT_VERSION'";
			   newExecuteQuery('qry','qry', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
			   document.getElementById('version_number').innerHTML = getResultData;
			}*/

			/*
			var projectIni = new Array();
			var formTitles = new Array();
			projectIni=setIniIdValue();
			localeName=getIniIdValue('locale');
			localeArray=setLocaleValues();
			if(localeName!='english')
			{
				localeArray=setLocaleValues();
				formTitle=setLocaleTitles();
			}
			if(localeName=='marathi')
			{
				dschool=getMenuTitle("menu_general","GENERAL");
			}else
			{
				dschool="Module Name : GENERAL";
			}	

			stm_bm(["menu797b",700,"","Resource/blank.gif",0,"","",0,0,250,0,1000,1,0,0,"","100%",0,0,1,2,"default","hand","Resource/js/"],this);
			stm_bp("p0",[0,4,0,0,0,3,0,7,100,"",-2,"",-2,10,0,0,"#7F7F7F","#A1A4A7","",3,0,0,"#000000"]);
			stm_ai("p0i0",[0,getMenuTitle("module","Module"),"","",-1,-1,0,"","_self","","","","",0,0,0,"","",7,7,0,0,1,"#FFFFFF",1,"#FFFFFF",1,"","",3,3,0,0,"#FFFFFF","#FFFFFF","#000000","#FFFFFF","Normal 10pt Verdana","Normal 10pt Verdana",0,0],70,0);
			stm_bpx("p1","p0",[1,4,0,0,0,3,0,0]);
			stm_bpx("p1","p0",[1,4,0,0,0,3,0,0]);
			stm_aix("p1i0","p0i0",[0,getMenuTitle("LRB","LRB"),"","",-1,-1,0,"./man_menu.jsp"]);
			stm_aix("p1i3","p1i0",[0,getMenuTitle("General","General"),"","",-1,-1,0,"./gen_menu.jsp"]);
			stm_aix("p1i4","p0i0",[0,getMenuTitle("Logout","Logout"),"","",-1,-1,0,"../jsplib/login.jsp"]);
			stm_ep();

			stm_aix("p0i3","p0i0",[0,getMenuTitle("admin","Admin"),"","",-1,-1,0,"","_self","","","","",0,0,0,"","",7,7,0,0,1,"#FFFFFF",1,"#FFFFFF",1,"","",3,3,0,0,"#FFFFFF","#FFFFFF","#000000","#000000","Normal 10pt Verdana","Bold 10pt Verdana"],70,0);
			stm_bpx("p4","p1",[1,4,0,0,0,3,0,0]);
			stm_aix("p2i0","p1i0",[0,getMenuTitle("CREATEUSER","Create User"),"","",-1,-1,0,"../GEN/jspservlet/createuser.jsp"]);
			stm_aix("p2i0","p1i0",[0,getMenuTitle("USER_MST","User Entry"),"","",-1,-1,0,"../GEN/jspservlet/users_mst_gen_frm.jsp"]);
			//stm_aix("p2i0","p1i0",[0,getMenuTitle("CHANGEPASS","Change Password"),"","",-1,-1,0,"../GEN/jspservlet/changepwd_mst_gen_frm.jsp"]);
			stm_aix("p4i2","p1i0",[0,getMenuTitle("ASSGAUTH","Assign Authority"),"","",-1,-1,0,"../GEN/jspservlet/assign_authority.jsp"]);		
			stm_aix("p4i1","p1i0",[0,getMenuTitle("DATABKP","Data Backup"),"","",-1,-1,0,"../GEN/jspservlet/backup.jsp"]);
			stm_aix("p2i2","p1i0",[0,getMenuTitle("TEMPFDEL","Temporary File Deletion"),"","",-1,-1,0,"../GEN/jspservlet/deletion_temp.jsp"]);
				
			stm_ep();
				
			stm_ep();

			stm_em();*/
		</script>
		<div class="navbar navbar-fixed-top">
			<div class="navbar-inner">
				<div class="container">
					<div class="top-wrap">
						<ul id="mainmenu" class="nav">
							 <li class="dropdown" id="s~l">
								<a href="#" class="dropdown-toggle" data-toggle="dropdown" style="font-size:18px">Module<b class="caret"></b></a>
								<ul class="dropdown-menu">
									<li id="lrb"><a href="./man_menu.jsp">LRB</a></li>
									<li id="general"><a href="./gen_menu.jsp">General</a></li>
								</ul>
							 </li>
							
							 <li class="dropdown" id="m~l">
								<a href="#" class="dropdown-toggle" data-toggle="dropdown" style="font-size:18px">Admin<b class="caret"></b></a>
								<ul class="dropdown-menu">
									<li id="ddf"><a href="../GEN/jspservlet/createuser.jsp">Create User</a></li>	
									<li id="rtdef"><a href="../GEN/jspservlet/users_mst_gen_frm.jsp">User Entry</a></li>
									<li id="lqid"><a href="../GEN/jspservlet/assign_authority.jsp">Assign Authority</a></li>	
									<li id="lqid"><a href="../GEN/jspservlet/backup.jsp">Data Backup</a></li>
									<li id="lqid"><a href="../GEN/jspservlet/deletion_temp.jsp">Temporary File Deletion</a></li>	
								</ul>
							 </li>
							 
							 <li><a href='../jsplib/login.jsp'><span class='glyphicon glyphicon-user'></span>Sign Out</a></li>
						</ul>
					</div>
				</div>
			</div>
		</div>
		<br><br><br><br><br><br>
		<table border="1" align="center">
			<tr align="center">
			   <td align="center"><img  src="../images/list-report-450-176.png" width="450" height="176"><br>
   	          <h4>Version No. <span title="<%=session.getAttribute("patch_date")%>"><%=session.getAttribute("version_number")%></span></h4>
   	          </h4>		      </td>
			</tr>
			<tr>
				<td>
					<table align="center">
						<tr>
						   <td align="center"><span class="style2 style1">
							 <label class="style2">Designed & Developed By,</label>
							 </span></td>
						</tr>
						<tr>
						  <td align="center"><span class="style3"><img src="../images/welcome banner.jpg" width="270" height="110">
					      <label>
						    <div align="center"></div>
						    </span>						  </td>
						</tr>

						<tr>
						   <td align="center"><span class="style4">
						     <label><span class="style2">url : www.listspl.co.in</span></label>
						     </span></td>
						</tr>
					</table>				 </td>
			</tr>
		</table>
		<br>
		<center>
		   <h4>
		   <!-- <label><script type="text/javascript">document.write(dschool);</script></label>-->
	      </h4>
		</center>
	</body>
</html>