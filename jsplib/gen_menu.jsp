<%@ page contentType="text/html; charset=iso-8859-1" language="java" import="java.sql.*" errorPage="" %>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html>
	<head>
		<title>Preview</title>
		<script src="../jslib/library.js"></script>
	<script type="text/javascript" language="JavaScript1.2" src="Resource/js/stmenu.js"></script>
		<script type="text/javascript" language="JavaScript1.2">
		<!--
		window.onerror=function(m,u,l)
		{
			window.status = "Java Script Error: "+m;
			return true;
		}
		//-->
		</script>
	    <style type="text/css">
<!--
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
-->
        </style>
	</head>
	<body bgcolor="#DEE6E2" leftmargin="5" topmargin="5" style="height:100px;width:400px">
		<script type="text/javascript" language="JavaScript1.2">
			var projectIni = new Array();
			var formTitles = new Array();
			projectIni=setIniIdValue();
			localeName=getIniIdValue('locale');
			localeArray=setLocaleValues();
			formTitle=setLocaleTitles();
			
		if(localeName=='marathi')
		{
		dschool=getMenuTitle("menu_general","GENERAL");
		}else
		{
		dschool="Module Name : GENERAL";
		}	
			
			/*************************************************************************************************************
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
			stm_bp("p0",[0,4,0,0,0,3,0,7,100,"",-2,"",-2,10,0,0,"#7F7F7F","#B1C3BE","",3,0,0,"#000000"]);
			/*************************************************************************************************************
											PARAMETER INFORMATION OF stm_ai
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
			stm_ai("p0i0",[0,getMenuTitle("module","Module"),"","",-1,-1,0,"","_self","","","","",0,0,0,"","",7,7,0,0,1,"#FFFFFF",1,"#FFFFFF",1,"","",3,3,0,0,"#FFFFFF","#FFFFFF","#000000","#000000","Normal 10pt Verdana","Bold 10pt Verdana",0,0],0,0);
				stm_bpx("p1","p0",[1,4,0,0,0,3,0,0]);
				stm_bpx("p1","p0",[1,4,0,0,0,3,0,0]);
//				stm_aix("p1i0","p0i0",[0,"Bills Of Material","","",-1,-1,0,"../MIM/jspservlet/billofmatl_mst_mim_frm.jsp"]);//,"_self","","","","",0,0,0,"","",7,7,0,0,1,"#FFFFFF",1,"#FFFFFF",1,"","",3,3,0,0,"#FFFFFF","#FFFFFF","#000000","#000000","Normal 10pt Verdana","Normal 10pt Verdana"],0,0);
				stm_aix("p1i0","p0i0",[0,getMenuTitle("School","School"),"","",-1,-1,0,"../../menu/man_menu.html"]);
				stm_aix("p1i3","p1i0",[0,getMenuTitle("General","General"),"","",-1,-1,0,"../../menu/gen_menu.html"]);
				stm_aix("p1i4","p0i0",[0,getMenuTitle("Logout","Logout"),"","",-1,-1,0,"../../jsplib/login.jsp"]);
			stm_ep();

			stm_aix("p0i3","p0i0",[0,getMenuTitle("admin","Admin"),"","",-1,-1,0,"","_self","","","","",0,0,0,"","",7,7,0,0,1,"#FFFFFF",1,"#FFFFFF",1,"","",3,3,0,0,"#FFFFFF","#FFFFFF","#000000","#000000","Normal 10pt Verdana","Bold 10pt Verdana"],0,0);
				stm_bpx("p4","p1",[1,4,0,0,0,3,0,0]);
				//stm_aix("p4i0","p1i0",[0,"Day Closing / Day Start","","",-1,-1,0,"../GEN/jspservlet/calender_hdr_gen_frm.jsp"]);
				//stm_aix("p4i1","p1i0",[0,"Data Backup and Recovery","","",-1,-1,0,"../MIM/jspservlet/notYetCompleted.jsp"]);
				stm_aix("p2i0","p1i0",[0,getMenuTitle("usr_mst","User Entry"),"","",-1,-1,0,"../jspservlet/usr_mst.jsp"]);
				stm_aix("p4i1","p1i0",[0,getMenuTitle("configuration_prm_gen_frm","Configuration Setting"),"","",-1,-1,0,"../jspservlet/configuration_prm_gen_frm.jsp"]);
				stm_aix("p4i2","p1i0",[0,getMenuTitle("authority_management","Authority Management"),"","",-1,-1,0,"../jspservlet/authority_management.jsp"]);
				stm_aix("p2i3","p1i0",[0,getMenuTitle("changepwd_mst_gen_frm","Change Password"),"","",-1,-1,0,"../jspservlet/changepwd_mst_gen_frm.jsp"]);
				stm_aix("p2i4","p1i0",[0,getMenuTitle("backup_frm","BackUp"),"","",-1,-1,0,"../jspservlet/backup_frm.jsp"]);
				stm_aix("p2i4","p1i0",[0,getMenuTitle("reg_heading","Regional Headings"),"","",-1,-1,0,"../jspservlet/reg_heading.jsp"]);
			stm_ep();

			stm_em();
			//-->
		</script>
		</body>
</html>
