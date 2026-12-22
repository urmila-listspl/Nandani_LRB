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
<!--		<script type="text/javascript" language="JavaScript1.2">
		function displayVersionNumber()
		{
		  /* var qry = "select sch_varvalue from configurations_prm_gen where sch_varcode = 'CURRENT_VERSION'";
		   newExecuteQuery('qry','qry', "jsplib/exeLoadData.jsp","n","MAN",'detail', qry);
		   
           document.getElementById('version_number').innerHTML = getResultData;*/
		}
		var projectIni = new Array();
		var formTitles = new Array();
		projectIni=setIniIdValue();
	    localeName=getIniIdValue('locale');

		var dschool;
		if(localeName!='english')
		{
				localeArray=setLocaleValues();
				formTitle=setLocaleTitles();
		}
		if(localeName=='marathi')
		{
			dschool=getMenuTitle("menu_school","School");
		}
		else
		{
			dschool="Module Name :LRB";
		}


			stm_bm(["menu797b",700,"","Resource/blank.gif",0,"","",0,0,250,0,1000,1,0,0,"","100%",0,0,1,2,"default","hand","Resource/js/"],this);
			stm_bp("p0",[0,4,0,0,0,3,0,7,100,"",-2,"",-2,10,0,0,"#7F7F7F","#A1A4A7","",3,0,0,"#000000"]);
			stm_ai("p0i0",[0,getMenuTitle("module","Module"),"","",-1,-1,0," ","_self","","","","",0,0,0,"","",7,7,0,0,1,"#FFFFFF",1,"#FFFFFF",1,""," ",3,3,0,0,"#000000","#000000","#000000","#ffffff","Normal 10pt Verdana","Normal 10pt Verdana",0,0],70,0);
			stm_bpx("p1","p0",[1,4,0,0,0,3,0,0]);
				
			stm_aix("p1i0","p0i0",[0,getMenuTitle("LRB","LRB"),"","",-1,-1,0,"./man_menu.jsp"]);
			stm_aix("p1i3","p1i0",[0,getMenuTitle("General","General"),"","",-1,-1,0,"./gen_menu.jsp"]);
				
			stm_aix("p1i4","p0i0",[0,getMenuTitle("Logout","Logout"),"","",-1,-1,0,"../jsplib/login.jsp"]);
			stm_ep();




			stm_aix("p0i2","p0i0",[0,getMenuTitle("Parameters","Parameters"),"","",-1,-1,0,"","_self","","","","",0,0,0,"","",7,7,0,0,1,"#FFFFFF",1,"#FFFFFF",1,"","",3,3,0,0,"#FFFFFF","#FFFFFF","#000000","#000000","Normal 10pt Verdana","Bold 10pt Verdana"],70,0);
			stm_bpx("p3","p1",[1,4,0,0,0,3,0,0]);
			stm_aix("p3i3","p1i0",[0,getMenuTitle("DATABASEDRIVERS","Driver Definition"),"","",-1,-1,0,"../MAN/jspservlet/dbdrivers.jsp"]);
			stm_aix("p3i3","p1i0",[0,getMenuTitle("REPORTBUILDER","Report Table Definition"),"","",-1,-1,0,"../MAN/jspservlet/qrybuilddef.jsp"]);
			stm_aix("p3i3","p1i0",[0,getMenuTitle("STDFUNCT","Standard Variables And Functions"),"","",-1,-1,0,"../MAN/jspservlet/stdfunctions.jsp"]);
stm_aix("p3i3","p1i0",[0,getMenuTitle("LOVQRYID","Lov Query Id"),"","",-1,-1,0,"../MAN/jspservlet/lov_qry_id.jsp"]);
			stm_ep();
								
				
				


			stm_aix("p0i2","p0i0",[0,getMenuTitle("Define Query","Define Query"),"","",-1,-1,0,"","_self","","","","",0,0,0,"","",7,7,0,0,1,"#FFFFFF",1,"#FFFFFF",1,"","",3,3,0,0,"#FFFFFF","#FFFFFF","#000000","#000000","Normal 10pt Verdana","Bold 10pt Verdana"],70,0);
			stm_bpx("p3","p1",[1,4,0,0,0,3,0,0]);
			stm_aix("p3i3","p1i0",[0,getMenuTitle("MULTIDEFINEQRYREPORT","Build And Execute Report Using Query Builder"),"","",-1,-1,0,"../MAN/jspservlet/multidefineqryreport.jsp"]);
			stm_aix("p3i3","p1i0",[0,getMenuTitle("QUERYDEFINER","Build Report Using Sql Query"),"","",-1,-1,0,"../MAN/jspservlet/query_define_frm.jsp"]);
			stm_ep();
				
				
			stm_aix("p0i2","p0i0",[0,getMenuTitle("Query Executor","Query Executor"),"","",-1,-1,0,"","_self","","","","",0,0,0,"","",7,7,0,0,1,"#FFFFFF",1,"#FFFFFF",1,"","",3,3,0,0,"#FFFFFF","#FFFFFF","#000000","#000000","Normal 10pt Verdana","Bold 10pt Verdana"],70,0);
			stm_bpx("p3","p1",[1,4,0,0,0,3,0,0]);
			stm_aix("p3i3","p1i0",[0,getMenuTitle("QUERYEXECUTOR","Query Executor"),"","",-1,-1,0,"../MAN/jspservlet/queryexecutor.jsp"]);
			stm_aix("p3i3","p1i0",[0,getMenuTitle("EXPORTANDIMPORT","Export And Import"),"","",-1,-1,0,"../MAN/jspservlet/exportandimport.jsp"]);
			stm_ep();
				
			stm_aix("p0i2","p0i0",[0,getMenuTitle("Query","Query"),"","",-1,-1,0,"","_self","","","","",0,0,0,"","",7,7,0,0,1,"#FFFFFF",1,"#FFFFFF",1,"","",3,3,0,0,"#FFFFFF","#FFFFFF","#000000","#000000","Normal 10pt Verdana","Bold 10pt Verdana"],70,0);
			stm_bpx("p3","p1",[1,4,0,0,0,3,0,0]);
			var selectQuery="select prgh_code,prgh_desc,prgh_progfilename from program_mst_gen,QUERYREPT_DEFMST_GEN where prgh_code=QRDF_PRGID||'_QRY' order by prgh_code";
			newExecuteQuery('test','test',"jsplib/exeLoadData.jsp","n",'MAN','master',selectQuery);
			var prgList=getResultRowData.split("#");
			for(var prgCnt=1;prgCnt<prgList.length-1;prgCnt++)
			{
				var prgNmList=prgList[prgCnt].split("~");
				stm_aix("p3i0","p1i0",[0,getMenuTitle(prgNmList[0],prgNmList[1]),"","",-1,-1,0,"../MAN/jspservlet/"+prgNmList[2]]);
			}
			stm_ep();
			stm_em();
		</script>-->
		<!--<div class="navbar navbar-fixed-top">
			<div class="navbar-inner">
				<div class="container">
					 <div class="top-wrap">
						 <ul id="mainmenu" class="nav">
							<li class="dropdown" id="s~l">
								<a href="#" class="dropdown-toggle" data-toggle="dropdown">Module<b class="caret"></b></a>
								<ul class="dropdown-menu">
									<li id="lrb"><a href="./man_menu.jsp">LRB</a></li>
									<li id="general"><a href="./gen_menu.jsp">General</a></li>
									<li id="logout"><a href="../jsplib/login.jsp">Logout</a></li> 
								</ul>
							</li>
						 </ul>
					 </div>
				</div>
			</div>
		</div>-->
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
								<a href="#" class="dropdown-toggle" data-toggle="dropdown" style="font-size:18px">Parameters<b class="caret"></b></a>
								<ul class="dropdown-menu">
									<li id="ddf"><a href="../MAN/jspservlet/dbdrivers.jsp">Driver Definition</a></li>	
									<li id="rtdef"><a href="../MAN/jspservlet/qrybuilddef.jsp">Report Table Definition</a></li>
									<li id="svafunct"><a href="../MAN/jspservlet/stdfunctions.jsp">Standard Variables And Functions</a></li>
									<li id="lqid"><a href="../MAN/jspservlet/lov_qry_id.jsp">Lov Query Id</a></li>		
								</ul>
							 </li>
							 
							 <li class="dropdown" id="n~l">
								<a href="#" class="dropdown-toggle" data-toggle="dropdown" style="font-size:18px">Define Query<b class="caret"></b></a>
								<ul class="dropdown-menu">
									<li id="ddf"><a href="../MAN/jspservlet/multidefineqryreport.jsp">Build And Execute Report Using Query Builder</a></li>	
									<li id="rtdef"><a href="../MAN/jspservlet/query_define_frm.jsp">Build Report Using Sql Query</a></li>
								</ul>
							 </li>
							 
							 <li class="dropdown" id="o~l">
								<a href="#" class="dropdown-toggle" data-toggle="dropdown" style="font-size:18px">Query Executor<b class="caret"></b></a>
								<ul class="dropdown-menu">
									<li id="qexec"><a href="../MAN/jspservlet/queryexecutor.jsp">Query Executor</a></li>
									<li id="eaimp"><a href="../MAN/jspservlet/exportandimport.jsp">Export And Import</a></li>
								</ul>
							 </li>
						</ul>
					</div>
				</div>
			</div>
		</div>		
		<br><br><br><br><br><br>
		<table border="1" align="center">
			<tr align="center">
			   <td align="center"><img  src="../images/list-report-450-176.png" width="450" height="176"><br>
   	          <!--<h4>Version No <label id="version_number"></label>
   	          </h4>	-->
			  <h4>Version No. <span title="<%=session.getAttribute("patch_date")%>"><%=session.getAttribute("version_number")%></span></h4>
			  	      </td>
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
					</table>
				 </td>
			</tr>
		</table>
		<br>
		<center>
		   <h4>
		    	<label><script type="text/javascript">document.write(dschool);</script></label>
	      </h4>
		</center>
		<input type="text" id="menutext" name="menutext" value="" style="display:none"/>
	</body>
	<script type="text/javascript">
		var mainmenuObj   = document.getElementById("mainmenu");
		var menutextObj   = document.getElementById("menutext");
		var menuStr		  = mainmenuObj.innerHTML;
		menutextObj.value = mainmenuObj.innerHTML;
		
		var mainmenuQry="";
		var submenuQry="";
		var progQry="";

		//Start Query Definer Menu	
		mainmenuQry = "select distinct qrdf_mainmenu from queryrept_defmst_gen  where qrdf_module ='MAN' and nvl(qrdf_qrytorept,'Q')='Q' and qrdf_mainmenu is not null";
		
		submenuQry = "select distinct qrdf_submenu_1 from queryrept_defmst_gen  where qrdf_module ='MAN' and nvl(qrdf_qrytorept,'Q')='Q' ";
		submenuQry=submenuQry+" and nvl(qrdf_mainmenu,'X') =nvl(%qrdf_mainmenu,'X') "; 
		submenuQry = submenuQry +"and qrdf_submenu_1 is not null order by nvl(qrdf_submenu_1,'Z') ";
		submenuQry = submenuQry +" !!!! select distinct qrdf_submenu_2 from queryrept_defmst_gen  where qrdf_module ='MAN' ";
		submenuQry=submenuQry+" and nvl(qrdf_qrytorept,'Q')='Q' ";
		submenuQry=submenuQry+" and nvl(qrdf_mainmenu,'X') =nvl(%qrdf_mainmenu,'X') "; 
		submenuQry=submenuQry+" and nvl(qrdf_submenu_1,'X') =nvl(%qrdf_submenu_1,'X') "; 
		submenuQry=submenuQry+" and qrdf_submenu_2 is not null order by nvl(qrdf_submenu_2,'Z') ";
		
		progQry ="select qrdf_prgid,qrdf_desc,lower(qrdf_prgid)||'_qry.jsp' progfilename,qrdf_module";
		progQry=progQry+" ,nvl(qrdf_mainmenu,'`') qrdf_mainmenu,nvl(qrdf_submenu_1,'`') qrdf_submenu_1,nvl(qrdf_submenu_2,'`') qrdf_submenu_2 ";
		progQry=progQry+" from queryrept_defmst_gen ";
		progQry=progQry+" where qrdf_mainmenu =%qrdf_mainmenu";
		progQry=progQry+" and nvl(qrdf_submenu_1,'X') =nvl(%qrdf_submenu_1,'X') ";
		progQry=progQry+" and nvl(qrdf_submenu_2,'X') =nvl(%qrdf_submenu_2,'X') ";
		progQry=progQry+" order by qrdf_mainmenu,nvl(qrdf_submenu_1,'Z'),nvl(qrdf_submenu_2,'Z'),qrdf_desc";
		menutextObj.value=createDropDownMenuStr(menutextObj,mainmenuQry,submenuQry,progQry,"qrdf_mainmenu","qrdf_submenu_1!!!!qrdf_submenu_2",1);
		
		
		mainmenuObj.innerHTML=menutextObj.value+"<li><a href='../jsplib/login.jsp'><span class='glyphicon glyphicon-user'></span>Sign Out</a></li>";
	</script>
</html>