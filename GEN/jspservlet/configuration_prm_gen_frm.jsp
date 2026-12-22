<html>
<head>
<title>Configuration Parameters Setting</title>
</head>

<link rel="stylesheet" href="../../csslib/common.css">

<!-- for grid -->
	<link rel="stylesheet" href="../../csslib/dhtmlXGrid.css">
	<script src="../../jslib/grid/dhtmlXGrid.js"></script>
	<script src="../../jslib/grid/dhtmlXCommon.js"></script>
	<script src="../../jslib/grid/dhtmlXGridCell.js"></script>
	<script src="../../jslib/gridFunctions.js"></script>
	
<!-- for tab panes -->
	<link rel="stylesheet" href="../../csslib/dhtmlXTabbar.css">
	<script src="../../jslib/tabbar/dhtmlXTabbar.js"></script>
	<script src="../../jslib/tabbar/dhtmlXTabbar_start.js"></script>

<!-- form specific -->
	<script src="../js/configuration_prm_gen.js"></script>
	<script src="../../jslib/library.js"></script>
		<!-- <script src="../../jslib/commonLibrary.js"></script>-->
	<script src="../../jslib/keyListener.js"></script>
	<script src="../../menu/Resource/js/stmenu.js"></script>

<body class="form_bgcolor" onLoad="doOnLoad()">
	<form name ="configuration_prm_gen_frm" id="configuration_prm_gen_frm" action="../../jsplib/saveData.jsp" method="post" >
		<jsp:include page="../../jsplib/header_frm.jsp"></jsp:include>
      <table align="center">
			<tr>
				<td>
				  <div id="ConfigTab" name="ConfigTab" tabheight="35" tabstyle="winScarf" class="dhtmlxTabBar" imgpath="../../images/"  style="width:900px; height:350px;" skinColors="#DEE6E2,#DEE6E2" >
						<div id="gen" name="General" >
							<!-- grid created -->
							<table>
							
								<tr bordercolor="#CCCCCC" >
									<td height="25" colspan="8">											
										<div name ="GrdGen"  id="GrdGen" height="300">
											<span class="style1"></span>
										</div>
									</td>
								</tr>
						  	</table>	
							<!-- grid created -->
						</div>
						<div id="mim" name="School">					
							<!-- grid created -->
							<table>
								<tr bordercolor="#CCCCCC" >
									<td height="25" colspan="8">											
										<div name ="GrdMim"  id="GrdMim" height="300">
											<span class="style1"></span>
										</div>
									</td>
								</tr>
						  	</table>
							<!-- grid created -->	
						</div>
				 	</div>
			 	</td>
			</tr>
	  </table>
	  <table id="hidden_tab"></table>
	<jsp:include page="../../jsplib/footer_frm.jsp" flush="true"></jsp:include>
	</form>
</body>
</html>