<%
session.setAttribute("recordStatus","");
%>
<html>
	<head>
		<title>Preview</title>
		<script type="text/javascript" src="../jslib/jquery-1.9.1.js"></script>
		<script type="text/javascript" src="../jslib/jquery.min.js"></script>
		<script type="text/javascript" src="../jslib/jquery-ui.min.js"></script>
		<script src="../jslib/commonLibrary.js"></script>
		<script src="../jslib/commonAuth.js"></script>
		<script type="text/javascript" language="JavaScript1.2" src="Resource/js/stmenu.js"></script>
		<script type="text/javascript" language="JavaScript1.2"></script>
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
	<body bgcolor="#E3EFFF" leftmargin="5" topmargin="5" style="height:100px;width:400px" onLoad="displayVersionNumber()">
	<div id="menuObj"></div>
		<script type="text/javascript" language="JavaScript1.2">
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


/*************************************************************************************************************;
			stm_bm(["menu797b",700,"","Resource/blank.gif",0,"","100%"(<- MENU-BAR HORIZONTAL WIDTH),
			0(<- ALIGNMENT 0-LEFT ALIGN, 1-CENTER ALIGN, 2-RIGHT ALIGN),
			0,250,0,1000,1,0,0,"","",0,0,1,2,
			"default" 					(<- NORMAL CURSOR STYLE),
			"hand" 						(<- MOUSE OVER CURSOR STYLE),
			"Resource/js/"],this);
			*************************************************************************************************************/
			stm_bm(["menu797b",700,"","Resource/blank.gif",0,"","",0,0,250,0,1000,1,0,0,"","100%",0,0,1,2,"default","hand","Resource/js/"],this);
			/*************************************************************************************************************
											PARAMETER INFORMATION OF stm_bp
			stm_bp("p0",[0,4,0,0,0,3,0,7,100,
			"progid:DXImageTransform.Microsoft.Pixelate(MaxSquare=15,enabled=0,Duration=1.00)" (-> menu call with blur)
			,-2,"",-2,10,0,0,"#7F7F7F",
			"#B1C3BE" (<-MENU BACKGROUND COLOR),
			"",3,0,0,"#000000"]);
			*************************************************************************************************************/
			stm_bp("p0",[0,4,0,0,0,3,0,7,100,"",-2,"",-2,10,0,0,"#7F7F7F","#A1A4A7","",3,0,0,"#000000"]);
			/*************************************************************************************************************

											 INFORMATION OF stm_ai
			stm_ai
			("p0i0",[0,"Transaction"	(<- MENU HEADING NAME),
			"","",-1,-1,0,"","_self","","","","",0,0,0,
			"Resource/arrow_r.gif"		(<- NAME OF AN IMAGE FOR STATIC DISPLAY FOR MAIN MENU),
			"Resource/arrow_r.gif"		(<- NAME OF AN IMAGE FOR MOUSE OVER DISPLAY FOR MAIN MENU),
			0							(<- SIZE OF AN IMAGE FOR STATIC DISPLAY FOR MAIN MENU),
			0							(<- SIZE OF AN IMAGE FOR MOUSE OVER DISPLAY FOR MAIN MENU),
			0,0,1,
			"#FFFFFF",1,"#FFFFFF",1,"","",
			3,3,0,0,					(<-X,X,BORDER WIDTH ALL DIRECTION),
			"#FFFFFF","#FFFFFF",
			"#000000"  					(<-MENU-COLOR),
			"#000000"					(<-MOUSE-OVER-COLOR),
			"Normal 10pt Verdana"		(<- NORMAL VIEW MENU PROPERTIES FONT-WEIGHT, FONT-SIZE, FONT-FAMILY ),
			"Normal 10pt Verdana"		(<-MOUSE OVER VIEW MENU PROPERTIES FONT-WEIGHT, FONT-SIZE, FONT-FAMILY ),
			0,0],10,0);
			*************************************************************************************************************/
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
		</script>
		<br><br><br>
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
	</body>
</html>