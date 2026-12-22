<html>
	<head>
		<title>Day Begin - Day End</title>
	</head>
	<link rel="stylesheet" type="text/css" href="../../csslib/common.css">
	<link rel="stylesheet" href="../../csslib/dhtmlXGrid.css">
	<!-- form specific -->
	<script src="../../jslib/grid/dhtmlXCommon.js"></script>
	<script src="../../jslib/grid/dhtmlXGrid.js"></script>	
	<script src="../../jslib/grid/dhtmlXGridCell.js"></script>	
	<script src="../../jslib/keyListener.js"></script>
	<script src="../../jslib/gridFunctions.js"></script>
	<script src="../js/calender_hdr_gen.js"></script>
	<script src="../../jslib/library.js"></script>

	<body class="form_bgcolor" onLoad="doOnLoad()">
		<form action="../../jsplib/saveData.jsp" method="post" name ="calender_hdr_gen_frm" id="calender_hdr_gen_frm">
			<jsp:include page="../../jsplib/header_frm.jsp" flush="false" />
			<center>
			<table class="for_tabledata_right" >
              <tr>
                <td width="391" class="for_tabledata_right">&nbsp;</td>
                <td width="10">&nbsp;</td>
                <td colspan="2">&nbsp;</td>
              </tr>
              <tr>
                <td class="for_tabledata_right"><label id="lbl_lst_day_begindate">Will Close Day Of</label>&nbsp;</td>
                <td>&nbsp;</td>
                <td align="left" colspan="2">
					<input name="day_end_date" type="text" class="largecodechar_property" id="day_end_date" maxlength="12" >
				</td>
              </tr>
              <tr>
                <td class="for_tabledata_right">&nbsp;</td>
                <!--td>&nbsp;</td-->
                <td><table id="tab_test">&nbsp;</table></td>
                <td colspan="2">&nbsp;</td>
              </tr>
              <tr>
                <td class="for_tabledata_right"><label id="lbl_clh_date">Will Begin Day Of</label>&nbsp;</td>
                <td>&nbsp;</td>
                <td width="162" align="left" >
					<input name="day_begin_date" type="text" class="largecodechar_property" id="day_begin_date" maxlength="12">
				</td>
                <td width="287" ><div align="left">
                  <input name="Button_Day_Begin" type="button" id="Button_Day_Begin" value="Begin Day " class="for_largebutton" onClick="mySave_fun()" >
                  <input name="clh_date" type="hidden" id="clh_date">
                  <input name="clh_dayendsts" type="hidden" id="clh_dayendsts">
                  <input name="clh_daybgnsts" type="hidden" id="clh_daybgnsts">
			    </div></td>
              </tr>
              <tr>
                <td></td>
                <td><input type="hidden" id="clh_module" name="clh_module" value="<%= request.getParameter("module") %>"></td>
                <td>&nbsp;</td>
                <td>&nbsp;</td>
              </tr>
            </table>
			<label>Tasks Of ToDay</label>
			<table border="1px" bordercolor="#B1C3BE" align="center">
						<tr>
							<td align="center"> 
								<div id="gridbox1" height="180px" width="800px" align="center"  bordercolor="#CCCCCC"></div>
							</td>
						</tr>
			</table>
			<br>
			<label>Day End Errors/Warning</label>
			<table border="1px" bordercolor="#B1C3BE" align="center">
						<tr>
							<td align="center"> 
								<div id="gridbox2" height="180px" width="800px" align="center"  bordercolor="#CCCCCC"></div>
							</td>
						</tr>
			</table>
			</center>
			<table id="hidden_tab"></table>
  	<jsp:include page="../../jsplib/footer_frm.jsp" flush="true" />
	</form>
	</body>
</html>